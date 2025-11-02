import { CWD, printCWD } from './state.js';
import { guard, invalidInput } from './errors.js';

import * as nwd from '../commands/nwd.js';
import * as files from '../commands/files.js';
import { osinfo } from '../commands/osinfo.js';
import { hash } from '../commands/hash.js';
import { compress, decompress } from '../commands/brotli.js';

const handlers = {
  up: nwd.up,
  cd: nwd.cd,
  ls: nwd.ls,

  cat: files.cat,
  add: (args) => files.add(args, CWD),
  mkdir: (args) => files.mkdir(args, CWD),
  rn: files.rn,
  cp: files.cp,
  mv: files.mv,
  rm: files.rm,

  os: osinfo,

  hash,
  compress,
  decompress
};

export const route = guard(async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  if (trimmed === '.exit') return 'exit';

  const [cmd, ...rest] = trimmed.split(/\s+/);
  const h = handlers[cmd];
  if (!h) return invalidInput();
  await h(rest);
}, printCWD);
