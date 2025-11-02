import crypto from 'node:crypto';
import fs from 'node:fs';
import { resolvePath } from '../utils/path.js';
import { invalidInput } from '../core/errors.js';

export const hash = async (args) => {
  if (args.length !== 1) return invalidInput();

  const filePath = resolvePath(args[0]);

  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha256');
    const stream = fs.createReadStream(filePath);

    stream.on('data', (chunk) => hash.update(chunk));
    stream.on('end', () => {
      const finalHash = hash.digest('hex');
      console.log(finalHash);
      resolve(finalHash);
    });
    stream.on('error', (err) => reject(err));
  });
};
