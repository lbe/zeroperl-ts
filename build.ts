/*
 * Modified by lbe in the fork https://github.com/lbe/zeroperl-ts.
 * Original: zeroperl-ts by 6over3, https://github.com/6over3/zeroperl-ts,
 * licensed under the Apache License, Version 2.0 (see LICENSE).
 *
 * Changes:
 * - 2026-12-05: the bundles start with a notice of the fork's changes.
 */

const shared = {
  entrypoints: ['index.ts'],
  sourcemap: 'inline' as const,
  minify: true,
  // Minifying removes the source files' comments, so the bundles carry the
  // change notice that the Apache License requires.
  banner:
    '/*! zeroperl-ts, modified by lbe in the fork https://github.com/lbe/zeroperl-ts.' +
    ' Original: https://github.com/6over3/zeroperl-ts.' +
    ' Licensed under the Apache License, Version 2.0.' +
    ' Changed files: index.ts, wasi/abi.ts, wasi/asyncify.ts, wasi/features/fd.ts; see MODIFICATIONS.md. */',
};

await Promise.all([
  Bun.build({
    ...shared,
    outdir: 'dist/esm',
    format: 'esm',
    target: 'browser',
    naming: {
      entry: '[name].js',
      chunk: '[name].js',
      asset: '[name].[ext]',
    },
  }),
  Bun.build({
    ...shared,
    outdir: 'dist/cjs',
    format: 'cjs',
    target: 'node',
    naming: {
      entry: '[name].cjs',
      chunk: '[name].cjs',
      asset: '[name].[ext]',
    },
  }),
]);

export {};