module.exports = {
  ...require('./base.cjs'),
  parserOptions: {
    project: ['./tsconfig.json'],
    tsconfigRootDir: process.cwd()
  },
  rules: {
    '@typescript-eslint/no-misused-promises': 'error'
  }
};
