import {readFile} from 'node:fs/promises';
// Small build-time linker for the project's local, named-only, acyclic ES modules.
// Scope each module so duplicate private identifiers cannot collide.
export async function bundleDirector(){
 const modules=new Map(),visiting=new Set(),chunks=[];
 async function visit(filename){
  if(visiting.has(filename))throw Error('Cyclic director dependency: '+filename);
  if(modules.has(filename))return modules.get(filename);
  visiting.add(filename);
  let source=await readFile(new URL('../dist/'+filename,import.meta.url),'utf8');
  const imports=[...source.matchAll(/^import\s*\{([^}]+)\}\s*from\s*['"]\.\/([^'"]+)['"];?\s*$/gm)];
  const reexports=[...source.matchAll(/^export\s*\{([^}]+)\}\s*from\s*['"]\.\/([^'"]+)['"];?\s*$/gm)];
  const bindings=[],exports=[];
  const names=body=>body.split(',').map(x=>x.trim()).filter(Boolean).map(x=>x.split(/\s+as\s+/));
  for(const m of imports){const dep=await visit(m[2]);bindings.push('const { '+names(m[1]).map(([a,b])=>b?`${a}: ${b}`:a).join(', ')+' } = '+dep+';');source=source.replace(m[0],'');}
  for(const m of reexports){const dep=await visit(m[2]);for(const [a,b] of names(m[1]))exports.push(`${b??a}: ${dep}.${a}`);source=source.replace(m[0],'');}
  source=source.replace(/^export\s+((?:async\s+)?function|const|let|class)\s+([A-Za-z_$][\w$]*)/gm,(_,type,name)=>{exports.push(name);return `${type} ${name}`;});
  source=source.replace(/^export\s*\{([^}]+)\};?\s*$/gm,(_,body)=>{for(const [a,b] of names(body))exports.push(b?`${b}: ${a}`:a);return '';});
  if(/^\s*(import|export)\s/m.test(source))throw Error('Unsupported module syntax: '+filename);
  const ref='__directorModule'+modules.size;modules.set(filename,ref);visiting.delete(filename);
  chunks.push(`const ${ref}=(()=>{\n${bindings.join('\n')}\n${source}\nreturn {${exports.join(',')}};\n})();`);return ref;
 }
 const root=await visit('intelligent-director.mjs');return chunks.join('\n')+`\nconst {directStory,directorCatalog}=${root};\n`;
}
