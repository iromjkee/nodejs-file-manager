import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { invalidInput } from '../core/errors.js';
import { resolvePath, assertExists } from '../utils/path.js';
import { pipe } from '../utils/streams.js';

async function resolveDestPath(srcAbs, destArgAbs, isCompress) {
  try {
 
    const stats = await fsp.stat(destArgAbs);
    if (stats.isDirectory()) {
      if (isCompress)
        return path.join(destArgAbs, path.basename(srcAbs) + '.br');
      const base = path.basename(srcAbs).replace(/\.br$/i, '');
      return path.join(destArgAbs, base);
    }
  } catch {

  }


  if (destArgAbs === '.' || destArgAbs === './') {
    const cwd = process.cwd();
    if (isCompress)
      return path.join(cwd, path.basename(srcAbs) + '.br');
    const base = path.basename(srcAbs).replace(/\.br$/i, '');
    return path.join(cwd, base);
  }


  return destArgAbs;
}


export const compress = async (args) => {
  if (args.length !== 2) return invalidInput();

  const src = resolvePath(args[0]);
  const destArg = resolvePath(args[1]);

  await assertExists(src);
  const outPath = await resolveDestPath(src, destArg, true);

  await pipe(
    fs.createReadStream(src),
    zlib.createBrotliCompress(),
    fs.createWriteStream(outPath)
  );
};


export const decompress = async (args) => {
  if (args.length !== 2) return invalidInput();

  const src = resolvePath(args[0]);
  const destArg = resolvePath(args[1]);

  await assertExists(src);
  const outPath = await resolveDestPath(src, destArg, false);

  await pipe(
    fs.createReadStream(src),
    zlib.createBrotliDecompress(),
    fs.createWriteStream(outPath)
  );
};
