const getUsername = () => {
  const arg = process.argv.slice(2).find(a => a.startsWith('--username='));
  return arg ? arg.split('=').slice(1).join('=') : 'Anonymous';
};

export const username = getUsername();

export const welcome = () => console.log(`Welcome to the File Manager, ${username}!`);
export const goodbye = () => console.log(`Thank you for using File Manager, ${username}, goodbye!`);
