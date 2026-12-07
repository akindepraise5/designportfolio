// Stage the same public assets as the previous static deployment, after compilation.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';
const root=process.cwd();
const out=resolve(root,'dist');
rmSync(out,{recursive:true,force:true});
mkdirSync(out,{recursive:true});
for (const file of ['index.html','robots.txt','sitemap.xml']) cpSync(resolve(root,file),resolve(out,file));
const excluded=new Set(['Mockup','About me','Resume']);
cpSync(resolve(root,'assets'),resolve(out,'assets'),{recursive:true,filter:(source)=>{
  const parts=relative(resolve(root,'assets'),source).split(sep);
  return !excluded.has(parts[0]);
}});
