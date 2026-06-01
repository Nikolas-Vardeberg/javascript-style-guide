module.exports = {
  extends: [
    './packages/rules/best-practices',
    './packages/rules/imports',
    './packages/rules/node',
    './packages/rules/style',
  ].map(require.resolve),
};
