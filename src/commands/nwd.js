import fs from 'node:fs/promises';
import path from 'node:path';
import { CWD, setCWD } from '../core/state.js';
import { invalidInput } from '../core/errors.js';
import { resolvePath, upOne, isDir } from '../utils/path.js';
import { printEntries } from '../utils/lsFormat.js';

export const up = async (args) => {
  if (args.length) return invalidInput();
  setCWD(upOne(CWD));
};

export const cd = async (args) => {
  if (args.length !== 1) return invalidInput();
  const target = resolvePath(args[0]);
  await fs.access(target);
  if (!(await isDir(target))) throw new Error('not dir');
  setCWD(path.resolve(target));
};

export const ls = async (args) => {
  if (args.length) return invalidInput();
  const entries = await fs.readdir(CWD, { withFileTypes: true });
  const dirs = [], files = [];
  for (const e of entries) (e.isDirectory() ? dirs : files).push(e.name);
  printEntries(dirs, files);
};
