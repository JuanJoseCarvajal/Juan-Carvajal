#!/usr/bin/env node
// ARK-RWD-001 · dependency gate. Run from repository root. No package install needed.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
const files = execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const findings = new Set();
const astro = name => name === 'astro' || name.startsWith('@astrojs/');
for (const path of files) {
  if (!existsSync(path)) continue;
  if (path.endsWith('.astro') || /(^|\/)astro\.config\.[^/]+$/.test(path)) findings.add(path);
  if (/(^|\/)package\.json$/.test(path)) {
    const p = JSON.parse(readFileSync(path, 'utf8'));
    for (const field of ['dependencies','devDependencies','peerDependencies','optionalDependencies']) {
      for (const name of Object.keys(p[field] || {})) if (astro(name)) findings.add(path + ':' + field + ':' + name);
    }
  }
  if (/(^|\/)package-lock\.json$/.test(path)) {
    const p = JSON.parse(readFileSync(path,'utf8'));
    for (const name of Object.keys(p.packages || {})) if (/(^|\/)node_modules\/(astro|@astrojs\/[^/]+)$/.test(name)) findings.add(path+':'+name);
  }
  if (/(^|\/)(pnpm-lock\.yaml|yarn\.lock)$/.test(path)) {
    const content=readFileSync(path,'utf8');
    for (const line of content.split(/\r?\n/)) {
      const m=line.match(/^\s*['"]?(astro|@astrojs\/[^@\s'":]+)@[^\s]+/);
      if(m) findings.add(path+':'+m[1]);
    }
  }
}
const actual=[...findings].sort();
if (process.argv.includes('--inventory')) {console.log(JSON.stringify(actual,null,2));process.exit(0);}
const path='governance/arkans-responsive.json';
if (!existsSync(path)) {console.error('Missing '+path);process.exit(2);}
const policy=JSON.parse(readFileSync(path,'utf8'));
const allowed=new Set(policy.legacyAstroFindings || []);
const newFindings=actual.filter(x=>!allowed.has(x));
console.log(JSON.stringify({pattern:'ARK-RWD-001',astroStatus:actual.length?'migration-required':'astro-free',findings:actual,newFindings},null,2));
if(newFindings.length || (policy.astroMode === 'strict' && actual.length)) process.exit(1);
