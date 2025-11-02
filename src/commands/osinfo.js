import os from 'node:os';
import { invalidInput } from '../core/errors.js';

export const osinfo = async (args) => {
  if (args.length !== 1) return invalidInput();
  const flag = args[0];
  switch (flag) {
    case '--EOL':
      console.log(JSON.stringify(os.EOL));
      break;
    case '--cpus': {
      const cpus = os.cpus();
      console.log(`Overall CPUs: ${cpus.length}`);
      cpus.forEach((c, i) => console.log(`${i+1}. ${c.model} ~ ${(c.speed/1000).toFixed(2)} GHz`));
      break;
    }
    case '--homedir':
      console.log(os.homedir());
      break;
    case '--username':
      console.log(os.userInfo().username);
      break;
    case '--architecture':
      console.log(process.arch);
      break;
    default:
      invalidInput();
  }
};
