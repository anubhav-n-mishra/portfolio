import type { RunRequest, RunResult, LanguageSpec } from "./types";
import { runJavaScript } from "./jsRunner";

type CompilerResult = {
  js?: string;
  css?: string;
  stdout?: string;
  stderr?: string;
  exitCode?: number;
  error?: string;
};
type Toolchain = typeof import("code-playpad");

async function playpad(
  req: RunRequest,
  language: string,
): Promise<CompilerResult> {
  const root = new URL("/ide/", location.href).href;
  const lib: Toolchain = await import(
    /* webpackIgnore: true */ /* turbopackIgnore: true */ root +
      "pad/standalone.js"
  );
  lib.configureRust({ indexURL: root + "rust/", linkerURL: root + "linker/" });
  lib.configureGo({ indexURL: root + "go/" });
  lib.configureCSharp({ indexURL: root + "csharp/" });
  const compiler = await lib.getRuntime(language);
  req.signal?.throwIfAborted();
  const stop = () => compiler.stop?.();
  req.signal?.addEventListener("abort", stop);
  try {
    const out = await compiler.run(req.code, {
      stdin: req.stdin,
      onProgress: (p) => req.onStatus?.(p.message),
    });
    return {
      stdout: out.stdout,
      stderr: out.stderr,
      exitCode: out.failed ? 1 : 0,
    };
  } finally {
    req.signal?.removeEventListener("abort", stop);
  }
}

// Only the compiler is shared. Console programs execute in fresh, terminable workers.
let warm: Worker | undefined;
let release: ReturnType<typeof setTimeout> | undefined;
function compile(req: RunRequest, lang: LanguageSpec): Promise<CompilerResult> {
  const reusable = ["react", "worker-js"].includes(lang.engine);
  const worker = (reusable && warm) || new Worker("/compiler.js");
  if (reusable) {
    clearTimeout(release);
    warm = undefined;
  }
  return new Promise((resolve, reject) => {
    const finish = (data: CompilerResult) => {
      clearTimeout(timer);
      if (reusable && !data.error) {
        worker.onmessage = null;
        worker.onerror = null;
        warm = worker;
        release = setTimeout(() => {
          worker.terminate();
          warm = undefined;
        }, 120000);
      } else worker.terminate();
      req.signal?.removeEventListener("abort", abort);
      resolve(data);
    };
    const abort = () => finish({ exitCode: 130, error: "aborted" });
    const timer = setTimeout(
      () => finish({ exitCode: 124, error: "timeout" }),
      lang.engine === "clang" ? 90000 : 35000,
    );
    req.signal?.addEventListener("abort", abort);
    worker.onerror = (e) => {
      finish({ error: e.message || "Compiler worker failed", exitCode: 1 });
    };
    worker.onmessage = (e) => finish(e.data);
    const entry = req.paths?.[req.filename] ?? req.filename;
    try {
      worker.postMessage({
        language: lang.id,
        engine: lang.engine,
        files: { ...req.files, [entry]: req.code },
        entry,
        code: req.code,
        stdin: req.stdin,
      });
    } catch (error) {
      worker.terminate();
      reject(error);
    }
  });
}

function preview(js: string, css: string, globals: string) {
  // Keep user scripts in an opaque-origin iframe. Do not interpolate executable HTML.
  const script = JSON.stringify(js).replaceAll("<", "\\u003c");
  const style = JSON.stringify(globals + "\n" + css).replaceAll("<", "\\u003c");
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <link rel="stylesheet" href="/ide/vendor.css"><style>*{box-sizing:border-box;border:0 solid}body,h1,h2,h3,figure,p{margin:0}img{max-width:100%;height:auto}a{color:inherit;text-decoration:none}button{background:none;color:inherit;cursor:pointer}body{--font-jetbrains:monospace}</style>
 <script src="/ide/vendor.js"></script></head><body><div id="app"></div><script>
 window.addEventListener('error',e=>{const pre=document.createElement('pre');pre.style='color:#faa;background:#222;padding:15px;white-space:pre-wrap';pre.textContent=e.message;document.body.prepend(pre)});
 const style=document.createElement('style');style.textContent=${style};document.head.append(style);
 const run=document.createElement('script');run.textContent=${script};document.body.append(run);
 </script></body></html>`;
}

export async function runLocal(
  req: RunRequest,
  lang: LanguageSpec,
): Promise<RunResult> {
  const start = performance.now();
  const result = (out: CompilerResult): RunResult => ({
    engine: lang.engine,
    durationMs: Math.round(performance.now() - start),
    exitCode: out.exitCode ?? 0,
    stdout: out.stdout ?? "",
    stderr: out.stderr ?? "",
    error: out.error,
  });
  try {
    req.onStatus?.(lang.runHint);
    const out =
      lang.engine === "playpad"
        ? await playpad(req, lang.id)
        : await compile(req, lang);
    if (out.js !== undefined) {
      if (lang.engine === "react")
        req.onPreview?.(
          preview(
            out.js,
            out.css ?? "",
            req.files?.["src/app/globals.css"] ?? "",
          ),
          req.filename,
        );
      else
        return await runJavaScript({
          ...req,
          code: out.js,
          filename: "bundle.js",
        });
    }
    if (out.stdout) req.onOutput?.({ kind: "stdout", text: out.stdout });
    if (out.stderr) req.onOutput?.({ kind: "stderr", text: out.stderr });
    return result(out);
  } catch (e) {
    return result({
      exitCode: req.signal?.aborted ? 130 : 1,
      error: req.signal?.aborted ? "aborted" : (e as Error).message,
    });
  }
}
