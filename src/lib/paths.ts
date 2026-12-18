import type { TreeNode } from '@/store/editor';

export function resolvePath(base: string, input: string) {
  const parts: string[] = [];
  const path = input.replace(/^~(?=\/|$)/, '/');
  for (const part of (path.startsWith('/') ? path : base + '/' + path).split('/')) {
    if (part === '..') parts.pop();
    else if (part && part !== '.') parts.push(part);
  }
  return '/' + parts.join('/');
}

export function flatten(nodes: TreeNode[]): TreeNode[] {
  return nodes.flatMap(n => [n, ...flatten(n.children ?? [])]);
}

export function creationError(tree: TreeNode[], parent: string, name: string, file: boolean) {
  const nodes = flatten(tree);
  const dir = nodes.find(n => n.path === parent && n.type === 'folder');
  if (!dir) return 'Directory not found';
  if (!/^[\w.-]+$/.test(name) || name === '.' || name === '..' || name in Object.prototype)
    return 'Use letters, digits, dots, underscores or hyphens';
  if (dir.children?.some(n => n.name === name)) return 'Already exists';
  if (file && nodes.some(n => n.type === 'file' && n.name === name))
    return 'File names must be unique in this workspace';
}
