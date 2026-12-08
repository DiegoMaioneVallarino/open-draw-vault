import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {cultures,culturalAssets,assetsForCulture,culturalPresets} from '../dist/cultures.mjs';
import {catalog,searchAssets,assetKind} from '../dist/catalog.mjs';
import {parameterizedAsset} from '../dist/parametric-assets.mjs';
import {parameterDefinitions,normalizeParameters,parameterJsonSchema} from '../dist/parameters.mjs';
import {culturalBackgrounds,culturalEnvironmentArt} from '../dist/cultural-environments.mjs';
import {backgroundOptions,validateProject,renderProjectFrame} from '../dist/engine.mjs';
import {biomeLighting,renderBiomeLighting} from '../dist/biome-light.mjs';
import {projectPresets} from '../dist/presets.mjs';
import {renderMp4} from '../scripts/render.mjs';
const balanced=svg=>{const stack=[];for(const [,close,tag,_,self] of svg.matchAll(/<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*?)(\/?)>/g)){if(self)continue;if(close){if(stack.pop()!==tag)return false;}else stack.push(tag);}return stack.length===0;};
test('Cuatro paquetes, 80 entradas, búsqueda y anclajes',()=>{
 assert.equal(cultures.length,4);assert.equal(culturalAssets.length,80);assert.equal(new Set(culturalAssets.map(a=>a.svg)).size,80);
 for(const c of cultures){const a=assetsForCulture(c.id);assert.equal(a.length,20);assert.equal(a.filter(x=>assetKind(x)==='building').length,6);assert.equal(a.filter(x=>assetKind(x)==='person').length,6);assert.equal(searchAssets(culturalAssets,c.name).length,20);for(const x of a){assert.ok(catalog.includes(x));assert.ok(balanced(x.svg),x.id);assert.doesNotMatch(x.svg,/NaN|undefined|Infinity/);if(assetKind(x)==='tool')assert.equal(x.grip.length,2);if(assetKind(x)==='vehicle')assert.equal(x.seat.length,2);}}
});
test('Los parámetros arquitectónicos alteran el SVG en todos los arquetipos y se validan',()=>{
 for(const a of culturalAssets.filter(x=>x.generator==='cultural-building')){for(const [key,value] of Object.entries({wall:'#123456',roofColor:'#123456',trim:'#123456',damage:80,ornaments:8})){const s=parameterizedAsset(a,{[key]:value}).svg;assert.notEqual(s,a.svg,a.id+':'+key);assert.ok(balanced(s));assert.equal(s,parameterizedAsset(a,{[key]:value}).svg);}assert.throws(()=>normalizeParameters({floors:3},a));assert.throws(()=>normalizeParameters({ornaments:9},a));assert.ok(parameterDefinitions(a).ornaments);}
 assert.ok(parameterJsonSchema().required.includes('ornaments'));assert.throws(()=>normalizeParameters({ornaments:3},catalog.find(a=>a.id==='lion')));
});
test('Fondos culturales e iluminación registrados',()=>{for(const b of culturalBackgrounds){assert.ok(backgroundOptions.includes(b));assert.ok(balanced(culturalEnvironmentArt[b.id].background));assert.ok(biomeLighting[b.id]);assert.match(renderBiomeLighting(b.id,72),/feColorMatrix/);}});
test('Cuatro historias culturales reproducibles y persistentes',()=>{for(const demo of culturalPresets){assert.ok(projectPresets.includes(demo));const p=validateProject(demo.project,catalog);assert.deepEqual(validateProject(JSON.parse(JSON.stringify(p)),catalog),p);for(const t of [0,2.5,4.9,5,7.5,9.9]){const f=renderProjectFrame(p,t,catalog);assert.ok(balanced(f));assert.doesNotMatch(f,/NaN|undefined|Infinity/);}}});
test('Exportación MP4 real de un escenario cultural',async t=>{if(!process.env.FAUNA_TEST_RENDER){t.skip('FAUNA_TEST_RENDER=1');return;}const dir=await mkdtemp(join(tmpdir(),'fauna-culture-'));try{const p=validateProject({scenes:[{...culturalPresets[0].project.scenes[0],duration:.5}]},catalog);const file=join(dir,'culture.mp4');await renderMp4(p,catalog,file);assert.equal((await readFile(file)).subarray(4,8).toString(),'ftyp');}finally{await rm(dir,{recursive:true,force:true});}});
