import {prepareOffline} from '@/lib/offline';
import { languageFor } from './languages';
import { runLocal } from './local';
import { runPython } from './pythonRunner';
import { runRemote } from './remoteRunner';
import type { RunRequest, RunResult } from './types';

export * from './types';
export * from './languages';
export { PYODIDE_VERSION, isPythonWarm } from './pythonRunner';

/**
 * Builds the document shown in the Simple Browser for `html`/`css` files.
 * Returned rather than executed, because "running" markup means rendering it.
 */
export function buildPreviewDocument(filename: string, code: string): string {
  if (/\.css$/i.test(filename)) {
    return `<!doctype html>
<html><head><meta charset="utf-8"><title>${filename}</title>
<style>${code}</style></head>
<body>
  <h1>Heading one</h1>
  <p>A paragraph of sample copy, so the stylesheet has something to style. <a href="#">A link</a> sits inside it.</p>
  <button>A button</button>
  <ul><li>First item</li><li>Second item</li><li>Third item</li></ul>
</body></html>`;
  }
  return code;
}

/**
 * Runs a file with whichever engine its extension maps to.
 *
 * Only explicitly marked remote languages use the external compiler service.
 */
export async function runCode(req: RunRequest): Promise<RunResult> {
  const lang = languageFor(req.filename);

  if (!lang) {
    const ext = req.filename.split('.').pop();
    return {
      exitCode: 1,
      stdout: '',
      stderr: '',
      durationMs: 0,
      engine: 'none',
      error: `Nothing here knows how to run a .${ext} file.`,
    };
  }

  if (lang.engine !== 'piston' && lang.engine !== 'preview') {
    const cached = await prepareOffline();
    req.onStatus?.(cached ? 'Using local tools · missing compiler files download once per version' : 'Offline cache unavailable · running online');
  }
  switch (lang.engine) {
    case 'react':
    case 'clang':
    case 'sqlite':
    case 'playpad':
    case 'worker-js':
      return runLocal(req,lang);
    case 'pyodide':
      return runPython(req);
    case 'piston':
      return runRemote(req, lang);
    case 'preview':
      return {
        exitCode: 0,
        stdout: '',
        stderr: '',
        durationMs: 0,
        engine: 'preview',
      };
    default:
      return {
        exitCode: 1,
        stdout: '',
        stderr: '',
        durationMs: 0,
        engine: 'none',
        error: `No engine for ${lang.label}.`,
      };
  }
}
