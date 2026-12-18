import {
  cpSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { build } from "esbuild";
// Explicit public allowlist. Never scan the repo for private files.
const paths = [
  "src/app/portfolio/page.tsx",
  "src/app/globals.css",
  "src/components/Atlas.tsx",
  "src/components/Atlas.module.css",
  "src/components/Print.tsx",
  "src/components/Overture.tsx",
  "src/data/portfolio.ts",
  "package.json",
  "tsconfig.json",
];
const files = Object.fromEntries(
  paths.map((path) => [path, readFileSync(path, "utf8")]),
);
writeFileSync("src/data/workspace.json", JSON.stringify(files));
const out = "public/ide/";
mkdirSync(out, { recursive: true });
const copy = (src, dest) =>
  cpSync("node_modules/" + src, out + dest, { recursive: true });
for (const [name, src] of Object.entries({
  "esbuild.wasm": "esbuild-wasm/esbuild.wasm",
  "esbuild.js": "esbuild-wasm/lib/browser.min.js",
  "sql.js": "sql.js/dist/sql-wasm.js",
  "sql-wasm.wasm": "sql.js/dist/sql-wasm.wasm",
  python: "pyodide",
  clang: "@live-codes/clang-wasm/assets",
  "clang.js": "@live-codes/clang-wasm/dist/clang-wasm.global.js",
  "clang/THIRD-PARTY-NOTICES.md":
    "@live-codes/clang-wasm/THIRD-PARTY-NOTICES.md",
  pad: "code-playpad/dist",
  rust: "@code-playpad/toolchain-for-rust/dist",
  go: "@code-playpad/toolchain-for-go/dist",
  csharp: "@code-playpad/csharp-toolchain/dist",
}))
  copy(src, name);
for (const name of [
  "lld.wasm",
  "lld.js",
  "COMPILER-NOTICES.txt",
  "THIRD-PARTY-NOTICES.txt",
  "MODIFICATIONS.md",
])
  copy("@code-playpad/cpp-toolchain/dist/" + name, "linker/" + name);
for (const pkg of [
  "code-playpad",
  "esbuild-wasm",
  "sql.js",
  "@live-codes/clang-wasm",
]) {
  if (existsSync("node_modules/" + pkg + "/LICENSE"))
    copy(pkg + "/LICENSE", pkg.split("/").pop() + "-LICENSE.txt");
}
// Prebundle third-party libraries only. User-editable code is compiled at run time.
let vendor = `import React from 'react';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/space-grotesk';
const deps={'react':React,'react/jsx-runtime':require('react/jsx-runtime'),'react-dom/client':require('react-dom/client'),'next/image':props=>React.createElement('img',props)};
window.require=name=>deps[name];`;
for (const pkg of ["react-icons/si", "lucide-react"]) {
  const names = new Set();
  for (const text of Object.values(files))
    for (const m of text.matchAll(
      /import\s*\{([^}]+)\}\s*from\s*["']([^"']+)["']/g,
    )) {
      if (m[2] === pkg)
        m[1]
          .split(",")
          .map((n) => n.trim())
          .filter(Boolean)
          .forEach((n) => names.add(n));
    }
  vendor +=
    "import {" +
    [...names] +
    '} from "' +
    pkg +
    '";deps["' +
    pkg +
    '"]={' +
    [...names] +
    "};";
}
await build({
  stdin: { contents: vendor, resolveDir: process.cwd() },
  bundle: true,
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  outfile: out + "vendor.js",
  loader: { ".woff2": "dataurl", ".woff": "dataurl" },
});
