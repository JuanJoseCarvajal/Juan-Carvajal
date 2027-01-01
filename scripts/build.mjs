import { build } from 'esbuild';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
await mkdir('.build',{recursive:true});
await build({entryPoints:['src/build.tsx'],bundle:true,platform:'node',format:'esm',packages:'external',jsx:'automatic',outfile:'.build/site.mjs'});
await import(pathToFileURL(path.resolve('.build/site.mjs')).href);
await build({entryPoints:['src/scripts/experience-stage.ts'],bundle:true,platform:'browser',format:'iife',minify:true,outfile:'dist/experience-stage.js'});
