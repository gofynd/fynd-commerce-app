module.exports = {
  '*.{js,jsx,ts,tsx}': [
    'eslint --max-warnings=0',
    () => 'tsc -p tsconfig.json --noEmit',
  ],
  '*.{js,jsx,ts,tsx,json,css}': ['prettier --write'],
  '!.svgrrc.js': [],
};
