export const printEntries = (dirs, files) => {
  const rows = [
    ...dirs.sort((a,b)=>a.localeCompare(b)).map(n => `${n}\tdirectory`),
    ...files.sort((a,b)=>a.localeCompare(b)).map(n => `${n}\tfile`)
  ];
  rows.forEach(r => console.log(r));
};
