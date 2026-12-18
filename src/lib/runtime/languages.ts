import type { LanguageSpec } from './types';

// Everything the IDE knows how to run. Order matters only for the picker UI.
export const LANGUAGES: LanguageSpec[] = [
  {id:'json', label:'JSON', extensions:['json'],engine:'preview',runHint:'Validate and format JSON',remote:false},
  { id:'react', label:'React', extensions:['tsx','jsx'], engine:'react', runHint:'Building with esbuild WebAssembly',remote:false },
  {
    id: 'javascript',
    label: 'JavaScript',
    extensions: ['js', 'mjs', 'cjs'],
    engine: 'worker-js',
    runHint: 'Runs locally in a sandboxed Web Worker',
    remote: false,
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    extensions: ['ts'],
    engine: 'worker-js',
    runHint: 'Compiled with esbuild WebAssembly in a local worker',
    remote: false,
  },
  {
    id: 'python',
    label: 'Python',
    extensions: ['py'],
    engine: 'pyodide',
    runHint: 'Real CPython compiled to WebAssembly, runs locally',
    remote: false,
  },
  {
    id: 'html',
    label: 'HTML',
    extensions: ['html', 'htm'],
    engine: 'preview',
    runHint: 'Rendered live in the Simple Browser',
    remote: false,
  },
  {
    id: 'css',
    label: 'CSS',
    extensions: ['css'],
    engine: 'preview',
    runHint: 'Previewed on a sample document in the Simple Browser',
    remote: false,
  },
  {
    id: 'c',
    label: 'C',
    extensions: ['c'],
    engine: 'clang',
    runHint: 'Clang WebAssembly · 28 MB first load',
    remote: false,
  },
  {
    id: 'cpp',
    label: 'C++',
    extensions: ['cpp', 'cc', 'cxx'],
    engine: 'clang',
    runHint: 'Clang WebAssembly · 28 MB first load',
    remote: false,
  },
  {
    id: 'java',
    label: 'Java',
    extensions: ['java'],
    engine: 'playpad',
    runHint: 'Java subset · browser interpreter',
    remote: false,
  },
  {
    id: 'go',
    label: 'Go',
    extensions: ['go'],
    engine: 'playpad',
    runHint: 'Go WebAssembly · browser target',
    remote: false,
  },
  {
    id: 'rust',
    label: 'Rust',
    extensions: ['rs'],
    engine: 'playpad',
    runHint: 'Experimental rustc WebAssembly · 74 MB first load',
    remote: false,
  },
  {
    id: 'ruby',
    label: 'Ruby',
    extensions: ['rb'],
    engine: 'piston',
    pistonId: 'ruby',
    runHint: 'Run in a remote sandbox',
    remote: true,
  },
  {
    id: 'php',
    label: 'PHP',
    extensions: ['php'],
    engine: 'piston',
    pistonId: 'php',
    runHint: 'Run in a remote sandbox',
    remote: true,
  },
  {
    id: 'csharp',
    label: 'C#',
    extensions: ['cs'],
    engine: 'playpad',
    runHint: 'C# WebAssembly · browser runtime',
    remote: false,
  },
  {
    id: 'kotlin',
    label: 'Kotlin',
    extensions: ['kt', 'kts'],
    engine: 'piston',
    pistonId: 'kotlin',
    runHint: 'Compiled and run in a remote sandbox',
    remote: true,
  },
  {
    id: 'swift',
    label: 'Swift',
    extensions: ['swift'],
    engine: 'piston',
    pistonId: 'swift',
    runHint: 'Compiled and run in a remote sandbox',
    remote: true,
  },
  {
    id: 'bash',
    label: 'Shell',
    extensions: ['sh', 'bash'],
    engine: 'piston',
    pistonId: 'bash',
    runHint: 'Run in a remote sandbox',
    remote: true,
  },
  {
    id: 'sql',
    label: 'SQLite',
    extensions: ['sql'],
    engine: 'sqlite',
    runHint: 'SQLite WebAssembly · in-memory database',
    remote: false,
  },
];

const BY_EXTENSION = new Map<string, LanguageSpec>();
for (const lang of LANGUAGES) {
  for (const ext of lang.extensions) BY_EXTENSION.set(ext, lang);
}

export function extensionOf(filename: string): string {
  const base = filename.split('/').pop() ?? filename;
  const dot = base.lastIndexOf('.');
  if (dot <= 0) return '';
  return base.slice(dot + 1).toLowerCase();
}

export function languageFor(filename: string): LanguageSpec | null {
  return BY_EXTENSION.get(extensionOf(filename)) ?? null;
}

export function isRunnable(filename: string): boolean {
  return languageFor(filename) !== null;
}

/** Extensions we can run, for the "no runnable file" hint in the UI. */
export const RUNNABLE_EXTENSIONS = [...BY_EXTENSION.keys()].sort();
