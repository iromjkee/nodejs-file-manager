import os from 'node:os';

export let CWD = os.homedir();
export const setCWD = (p) => { CWD = p; };

export const printCWD = () => console.log(`You are currently in ${CWD}`);
