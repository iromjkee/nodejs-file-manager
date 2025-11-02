import readline from 'node:readline/promises';
import { welcome, goodbye } from './utils/greetings.js';
import { route } from './core/router.js';

welcome();

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.prompt();

rl.on('line', async (line) => {
  const res = await route(line);
  if (res === 'exit') {
    goodbye();
    rl.close();
    return;
  }
  rl.prompt();
});

rl.on('SIGINT', () => {
  goodbye();
  rl.close();
});