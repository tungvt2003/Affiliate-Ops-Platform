module.exports = {
  ...require('./base.cjs'),
  extends: [...require('./base.cjs').extends, 'next/core-web-vitals'],
  env: {
    ...require('./base.cjs').env,
    browser: true
  }
};
