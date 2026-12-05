# Modifications

This is a fork of [zeroperl-ts](https://github.com/6over3/zeroperl-ts) by 6over3, licensed under the Apache License,
Version 2.0 (see [LICENSE](LICENSE)). lbe changed these files in the fork at <https://github.com/lbe/zeroperl-ts>.
The source files also state their changes in a comment at the top.

| File | Date | Change |
| --- | --- | --- |
| `index.ts` | 2026-05-03 | `loadWasmSource` uses a custom fetch in every runtime and caches only the bundled module; added `getPerlVersion` |
| `index.test.ts` | 2026-05-03 | Added tests for a custom fetch and for `getPerlVersion` |
| `index.test.ts` | 2026-12-01 | Added tests for file times, rename and unlink in `MemoryFileSystem` |
| `index.test.ts` | 2026-12-05 | The expected bundled Perl version is v5.42.2 |
| `wasi/abi.ts` | 2026-12-01 | Added `WASI_ERRNO_NOTEMPTY` and `WASI_ERRNO_PERM` |
| `wasi/asyncify.ts` | 2026-12-05 | `instantiate` compiles each source once and reuses the compiled module |
| `wasi/features/fd.ts` | 2026-12-01 | `MemoryFileSystem` stores file times and implements `fd_filestat_set_times`, `path_filestat_set_times`, `path_rename` and `path_unlink_file` |
| `build.ts` | 2026-12-05 | The bundles start with a notice of the fork's changes |
| `package.json` | 2026-12-05 | The package also contains `zeroperl-licenses/` and this file |
| `zeroperl.wasm` | 2026-12-05 | Replaced with a build of Perl 5.42.2 with ExifTool from [lbe/zeroperl](https://github.com/lbe/zeroperl) commit fabaef6 |
| `dist/` | 2026-12-05 | Built from the files above |

`zeroperl.wasm` contains zeroperl, Perl, ExifTool and other third-party software. Their licenses and notices are in
[zeroperl-licenses/LICENSE](zeroperl-licenses/LICENSE) and
[zeroperl-licenses/THIRD_PARTY_NOTICES.md](zeroperl-licenses/THIRD_PARTY_NOTICES.md).
