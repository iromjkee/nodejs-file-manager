import path from 'node:path';
import fs from 'node:fs/promises';
import { CWD } from '../core/state.js';

export const resolvePath = (p) => path.isAbsolute(p) ? path.normalize(p) : path.join(CWD, p);
export const assertExists = async (p) => { await fs.access(p); return p; };
export const isDir = async (p) => (await fs.stat(p)).isDirectory();
export const isFile = async (p) => (await fs.stat(p)).isFile();
export const sameDir = (p, name) => path.join(path.dirname(p), name);

export const upOne = (current) => {
  const root = path.parse(current).root;
  return current === root ? current : path.dirname(current);
};
