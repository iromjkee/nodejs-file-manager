import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { invalidInput } from '../core/errors.js';
import { resolvePath, assertExists, isDir, sameDir } from '../utils/path.js';
import { pipe } from '../utils/streams.js';

export const cat = async (args) => {
  if (args.length !== 1) return invalidInput();
  const p = resolvePath(args[0]);
  await pipe(fs.createReadStream(p), process.stdout);
  process.stdout.write('\n');
};

export const add = async (args, CWD) => {
  if (args.length !== 1) return invalidInput();
  const p = path.join(CWD, args[0]);
  await fsp.writeFile(p, '', { flag: 'wx' });
};

export const mkdir = async (args, CWD) => {
  if (args.length !== 1) return invalidInput();
  const p = path.join(CWD, args[0]);
  await fsp.mkdir(p, { recursive: false });
};

export const rn = async (args) => {
  if (args.length !== 2) return invalidInput();
  const src = resolvePath(args[0]);
  const dst = sameDir(src, args[1]);
  await fsp.rename(src, dst);
};

export const cp = async (args) => {
  if (args.length !== 2) return invalidInput();
  const src = resolvePath(args[0]);
  const dstDir = resolvePath(args[1]);
  await assertExists(src);
  await assertExists(dstDir);
  if (!(await isDir(dstDir))) throw new Error('dest not dir');
  const dst = path.join(dstDir, path.basename(src));
  await pipe(fs.createReadStream(src), fs.createWriteStream(dst));
};

export const mv = async (args) => {
  if (args.length !== 2) return invalidInput();
  const src = resolvePath(args[0]);
  const dstDir = resolvePath(args[1]);
  await cp([src, dstDir]);
  await fsp.unlink(src);
};

export const rm = async (args) => {
  if (args.length !== 1) return invalidInput();
  const p = resolvePath(args[0]);
  await fsp.unlink(p);
};
