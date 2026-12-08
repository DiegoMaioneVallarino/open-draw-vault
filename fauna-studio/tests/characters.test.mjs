import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {catalog,searchAssets,assetKind} from '../dist/catalog.mjs';
import {characterAssets,characterGrip,drawCharacter,randomCharacter,syncCharacterAppearance,copyCharacterToScene} from '../dist/parametric-characters.mjs';
import {characterParameters,parameterJsonSchema,normalizeParameters,resolveParameters} from '../dist/parameters.mjs';
import {parameterizedAsset} from '../dist/parametric-assets.mjs';
import {validateProject,renderProjectFrame} from '../dist/engine.mjs';
import {projectPresets} from '../dist/presets.mjs';
import {renderMp4} from '../scripts/render.mjs';
const base=characterAssets[0],scene=(animals)=>({background:'savanna',duration:1,animals});
const actor=(parameters)=>({id:base.id,actorId:'protagonista',parameters});
const balanced=svg=>{const stack=[];for(const [,close,tag,_,self] of svg.matchAll(/<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*?)(\/?)>/g)){if(self)continue;if(close){if(stack.pop()!==tag)return false;}else stack.push(tag);}return stack.length===0;};
test('12 perfiles modulares disponibles, únicos, buscables y con anclajes',()=>{
  assert.equal(characterAssets.length,12);assert.equal(new Set(characterAssets.map(a=>a.svg)).size,12);
  for(const a of characterAssets){assert.equal(assetKind(a),'person');assert.ok(catalog.includes(a));assert.ok(balanced(a.svg));assert.equal(a.grip.length,2);assert.doesNotMatch(a.svg,/NaN|undefined|Infinity/);}
  assert.equal(searchAssets(catalog,'personaje base')[0].id,base.id);
});
test('Cada modificador y opción cambia el arte de forma determinista y válida',()=>{
  const defaults=resolveParameters(base,{});
  for(const [key,def] of Object.entries(characterParameters)){
    const options=def.type==='enum'?Object.keys(def.options):def.type==='color'?['#112233']: [def.min,def.max];
    for(const value of options){if(value===defaults[key])continue;const p={[key]:value};const sprite=parameterizedAsset(base,p);assert.notEqual(sprite.svg,base.svg,key+':'+value);assert.equal(sprite.svg,parameterizedAsset(base,p).svg);assert.ok(balanced(sprite.svg));assert.doesNotMatch(sprite.svg,/NaN|undefined|Infinity/);}
  }
  for(const p of [{age:'unknown'},{stature:9},{skin:'<script>'},{pose:'bad'}])assert.throws(()=>normalizeParameters(p,base));
  assert.throws(()=>normalizeParameters({outfit:'armor'},catalog.find(a=>a.id==='lion')));
  assert.deepEqual(normalizeParameters({outfit:null},catalog.find(a=>a.id==='lion')),{});
  for(const k of Object.keys(characterParameters))assert.ok(parameterJsonSchema().required.includes(k));
});
test('Semillas reproducibles, anclaje de mano y cambio de color semántico',()=>{
  const a=randomCharacter(base,{outfit:'armor'},12);assert.deepEqual(a,randomCharacter(base,{outfit:'armor'},12));assert.notDeepEqual(a,randomCharacter(base,{outfit:'armor'},13));assert.equal(a.outfit,'armor');
  const p=resolveParameters(base,{pose:'point',build:1.2,stature:.85});assert.deepEqual(parameterizedAsset(base,{pose:'point',build:1.2,stature:.85}).grip,characterGrip(p));
  assert.match(drawCharacter(resolveParameters(base,{primary:'#123456',skin:'#789abc'})),/#123456/);
});
test('Continuidad de reparto conserva identidad, sincroniza aspecto y mantiene poses y transformaciones locales',()=>{
  const project=validateProject({scenes:[scene([actor({skin:'#744a39',outfit:'armor',pose:'wave',rotation:20})]),scene([actor({expression:'sad',pose:'sit',rotation:-10,hairstyle:'long'})]),scene([])]},catalog);
  const source=project.scenes[0].animals[0], target=project.scenes[1].animals[0];
  assert.equal(syncCharacterAppearance(project,source,base),1);assert.equal(target.parameters.skin,'#744a39');assert.equal(target.parameters.outfit,'armor');assert.equal(target.parameters.hairstyle,undefined);assert.equal(target.parameters.pose,'sit');assert.equal(target.parameters.expression,'sad');assert.equal(target.parameters.rotation,-10);
  assert.equal(copyCharacterToScene(source,project.scenes[2]),true);assert.equal(copyCharacterToScene(source,project.scenes[2]),false);assert.equal(project.scenes[2].animals[0].actorId,source.actorId);assert.notEqual(project.scenes[2].animals[0],source);assert.deepEqual(validateProject(JSON.parse(JSON.stringify(project)),catalog),project);
});
test('Demo de reparto, persistencia de variantes y render compartido',()=>{
  const p=validateProject(projectPresets.find(p=>p.id==='modular-cast').project,catalog);assert.equal(p.variants.length,1);assert.deepEqual(validateProject(JSON.parse(JSON.stringify(p)),catalog),p);
  for(const t of [0,2,4.9,5,8,9.9]){const frame=renderProjectFrame(p,t,catalog);assert.doesNotMatch(frame,/NaN|undefined|Infinity/);assert.ok(frame.includes('#97749c'));}
});
test('Exportación MP4 de personaje paramétrico',async t=>{
  if(!process.env.FAUNA_TEST_RENDER){t.skip('FAUNA_TEST_RENDER=1');return;}
  const root=await mkdtemp(join(tmpdir(),'fauna-char-'));try{const p=validateProject({scenes:[{...scene([actor({outfit:'armor',pose:'wave',skin:'#9d6b50',headwear:'helmet'})]),duration:.5}]},catalog);const dest=join(root,'cast.mp4');await renderMp4(p,catalog,dest);assert.equal((await readFile(dest)).subarray(4,8).toString(),'ftyp');}finally{await rm(root,{recursive:true,force:true});}
});
