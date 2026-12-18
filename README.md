# Anubhav Mishra — Portfolio IDE

A portfolio that looks like VS Code and behaves like one. The editor is editable, the
file tree is real, the terminal parses commands — and the run button actually executes
the file that is open.

**Live:** [anubhav.kuroex.in](https://anubhav.kuroex.in)

---

## Open the workspace

Visit [the portfolio](https://anubhav.kuroex.in/) or [open the IDE](https://anubhav.kuroex.in/#ide). The Explorer opens on the same Atlas.tsx used on the homepage.

1. Edit the heading in `src/components/Atlas.tsx`.
2. Run `npm run dev` in the embedded terminal. The preview rebuilds as you type. Run → Build portfolio and Ctrl+Enter on a portfolio module use the same build.
3. Use `export` to download a ZIP of the current text files and overlay it on a local clone. Refreshing the tab resets visitor edits. No visitor edits are published.

During prebuild and predev, `scripts/workspace.mjs` takes a snapshot of the public portfolio modules and prepares the dependencies. Update its explicit allowlist when adding a module. The browser command uses esbuild WebAssembly, a React root, a Next Image adapter and a sandboxed iframe. It supports the bundled imports and CSS modules. It does not start a Node server, install packages, run arbitrary lifecycle scripts or implement server-side Next.js APIs. Run the command in a local clone for the full Next.js server.

## Offline execution and hosting

Desktop visitors choose [Normal view](https://anubhav.kuroex.in/#top) or [IDE view](https://anubhav.kuroex.in/#ide). Phones start in the portfolio. The header opens the IDE.

```text
Static host ─── HTML, JS, fonts and on-demand WASM
                         │
               Service worker + Cache Storage
                         │
Browser tab ─── workspace tree and unsaved buffers
                 ├── terminal and Explorer
                 ├── build worker → sandboxed preview
                 └── language runtime → terminal output
```

- Deploy `npm run build` and serve `out/` at the origin root over HTTPS. GitHub Pages and static Vercel deployments use the same files. Local execution needs no server job queue or shared server filesystem. Each browser pays its own first download and CPU costs. Hosting bandwidth and device memory still limit capacity.
- IDE entry installs a service worker in production. The shell revision follows the HTML build. Local runtime assets are cached on first request, independently versioned by the lockfile, compiler and workspace build script. Rust and its linker use code-playpad's own versioned caches. New workers activate after old tabs close.
- Run a sample online before using that toolchain offline. Type `cache` to inspect storage. Clearing site data, browser eviction, private browsing restrictions or a compiler version change can require another download. Edits remain per tab. Remote Piston languages require a network connection.
- For the offline smoke test, serve the production export with `python -m http.server 8095 --directory out`. With Python Playwright and Chromium installed, run `python tests/offline.py hello.js query.sql hello.rs fizzbuzz.py two-sum.cpp`. Set `CHROMIUM` to use a system browser.

## Running code

Type `langs` for the extension list. Use `run two-sum.cpp`, for example, or select the file and press Ctrl+Enter. Compiler downloads occur on demand. Some are tens of megabytes and may exceed phone memory limits.

| Language | Execution |
|---|---|
| JS, TS | esbuild WebAssembly plus a fresh JavaScript worker |
| JSX, TSX | React DOM preview with local imports and a default component export |
| Python | Pyodide, with the bundled Python standard library |
| C, C++ | Clang WebAssembly with a WASI target |
| SQL | Temporary SQLite database via sql.js |
| Rust, Go, C# | Experimental browser toolchains from code-playpad |
| Java | code-playpad Java subset interpreter |
| HTML, CSS, JSON | Rendered preview or JSON validation |
| Ruby, PHP, Kotlin, Swift, Shell | Optional Piston service, subject to availability and access restrictions. The shell asks before sending code and stdin. |

Use trusted code. Workers allow the editor to stop runaway programs but have browser APIs and are not a complete security boundary. The source tree uses unique basenames. The browser UI runs one program at a time.

### Program input

Programs can read stdin. Set it from the keyboard icon in the terminal panel, from
Settings, or with `stdin 17\n25`. Read it with `input()` in Python and `readline()` in
JavaScript.

---

## Keyboard

| Shortcut | Action |
|---|---|
| `Ctrl+Enter` | Run the open file (stops it if already running) |
| `Ctrl+P` | Go to file |
| `Ctrl+Shift+P` | Command palette |
| `Ctrl+B` | Toggle sidebar |
| `` Ctrl+` `` | Toggle terminal |
| `Ctrl+S` | Save |
| `Ctrl+,` | Settings |
| `Ctrl+Shift+E` / `F` / `G` / `X` | Explorer / Search / Source Control / Extensions |
| `Ctrl+C` | Stop a running program (in the terminal) |

Typing `>` in the quick-open box turns it into a command search, as in real VS Code.

---

## Terminal

```
about  products  projects  skills  contact  resume     content
cd  ls  tree  mkdir  touch  cat  edit  export         files
run  node  python  gcc  g++  stdin  langs  cache  stop execution
open  clear  whoami  pwd  date  echo  neofetch  help   shell
```

Tab completes paths. Click a folder to target new entries or click the workspace heading for the root. Changing directories with `cd` also sets the Explorer destination. The shell accepts absolute and relative paths, `~` and `..`. File basenames are unique across the workspace. ↑/↓ walk the history.

---

## Panels

- **Explorer** — the workspace tree. Add files, or open your own from disk.
- **Search** — searches every file, including ones you have edited.
- **Source Control** — local modifications plus the repositories behind the work.
- **Extensions** — install/uninstall; state is shared with the terminal, so installing
  *Resume Download* enables the `resume` command.
- **Assistant** — answers questions about the work from the portfolio's own data. No API
  key and no network call, so it cannot fail and cannot invent a project.
- **Settings** — theme, font size, line numbers, minimap, motion, default stdin.

---

## Tech

- **Next.js 16** (App Router, static export)
- **TypeScript**, **Tailwind CSS**
- **Zustand** for editor, theme and runner state
- **esbuild-wasm**, **Clang**, **Pyodide**, **code-playpad** and **sql.js** for the browser toolchains

Photo credits and source links are in [public/credits.txt](public/credits.txt).

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
```

---

## Contact

- **Email** — anubhav09.work@gmail.com
- **GitHub** — [anubhav-n-mishra](https://github.com/anubhav-n-mishra)
- **LinkedIn** — [anubhav-mishra0](https://linkedin.com/in/anubhav-mishra0)

Dehradun, India · IST (UTC+5:30)
