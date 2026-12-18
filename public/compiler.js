// All compiler inputs come from a snapshot. No source leaves the browser.
let initialized;
self.onmessage = async ({
  data: { engine, language, code, stdin, files, entry },
}) => {
  try {
    let result;
    if (engine === "clang") {
      importScripts("/ide/clang.js");
      const compiler = await self.clangWasm.createCompiler(language, {
        baseUrl: new URL("/ide/clang/", self.location.href),
      });
      const { stdout, stderr, exitCode } = await compiler.run(code, stdin);
      result = { stdout, stderr, exitCode };
    } else if (engine === "sqlite") {
      importScripts("/ide/sql.js");
      const SQL = await self.initSqlJs({
        locateFile: (name) => "/ide/" + name,
      });
      const db = new SQL.Database();
      const tables = db.exec(code);
      result = {
        stdout:
          tables
            .map(({ columns, values }) =>
              [columns, ...values]
                .map((row) => row.map((v) => v ?? "NULL").join(" | "))
                .join("\n"),
            )
            .join("\n\n") + "\n",
      };
      db.close();
    } else {
      if (!initialized) {
        importScripts("/ide/esbuild.js");
        initialized = self.esbuild.initialize({
          wasmURL: "/ide/esbuild.wasm",
          worker: false,
        });
      }
      await initialized;
      const packages = [
        "react",
        "react-dom/client",
        "react/jsx-runtime",
        "next/image",
        "lucide-react",
        "react-icons/si",
      ];
      const mount = engine === "react";
      const target = JSON.stringify("./" + entry);
      const source = mount
        ? 'import React from "react";import {createRoot} from "react-dom/client";import App from ' +
          target +
          ';createRoot(document.getElementById("app")).render(React.createElement(App));'
        : "import " + target + ";";
      const build = await self.esbuild.build({
        stdin: { contents: source, resolveDir: "/", loader: "js" },
        bundle: true,
        write: false,
        outdir: "/out",
        platform: "browser",
        format: mount ? "iife" : "esm",
        jsx: "automatic",
        target: "es2022",
        define: { "process.env.NODE_ENV": '"production"' },
        plugins: [
          {
            name: "workspace",
            setup(build) {
              build.onResolve({ filter: /.*/ }, ({ path, importer, kind }) => {
                if (
                  kind === "url-token" ||
                  kind === "import-rule" ||
                  (mount && packages.includes(path))
                )
                  return { path, external: true };
                if (path.startsWith("@fontsource"))
                  return { path, namespace: "fonts" };
                const base = new URL(
                  importer || "/",
                  "https://workspace.local",
                );
                const file = new URL(
                  path.replace(/^@\//, "/src/"),
                  base,
                ).pathname.slice(1);
                const key = [
                  file,
                  ...[
                    ".tsx",
                    ".ts",
                    ".js",
                    ".jsx",
                    ".json",
                    "/index.tsx",
                    "/index.ts",
                    "/index.js",
                  ].map((ext) => file + ext),
                ].find((f) => Object.hasOwn(files, f));
                if (!key)
                  return {
                    errors: [{ text: "Missing workspace module: " + path }],
                  };
                return { path: "/" + key, namespace: "workspace" };
              });
              build.onLoad({ filter: /.*/, namespace: "fonts" }, () => ({
                contents: "",
              }));
              build.onLoad(
                { filter: /.*/, namespace: "workspace" },
                ({ path }) => {
                  const ext = path.split(".").pop();
                  return {
                    contents: files[path.slice(1)],
                    loader: path.endsWith(".module.css")
                      ? "local-css"
                      : ["mjs", "cjs"].includes(ext)
                        ? "js"
                        : ext,
                  };
                },
              );
            },
          },
        ],
      });
      result = {
        js: build.outputFiles.find((f) => f.path.endsWith(".js")).text,
        css: build.outputFiles.find((f) => f.path.endsWith(".css"))?.text || "",
      };
    }
    self.postMessage(result);
  } catch (e) {
    self.postMessage({ error: e.message || String(e), exitCode: 1 });
  }
};
