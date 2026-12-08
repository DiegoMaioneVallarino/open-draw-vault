import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog, assetKind } from '../dist/catalog.mjs';
import { validateProject, renderSceneLayers, renderProjectFrame } from '../dist/engine.mjs';
import { normalizeParameters, resolveParameters, primaryColor, parameterJsonSchema } from '../dist/parameters.mjs';
import { parametricAssets, parameterizedAsset } from '../dist/parametric-assets.mjs';
import { projectPresets } from '../dist/presets.mjs';
const house=catalog.find(a=>a.id==='building-house'), lion=catalog.find(a=>a.id==='lion');
const scene=parameters=>({duration:2,background:'savanna',lighting:0,animals:[{id:house.id,x:400,y:430,scale:1,parameters}]});
test('Parámetros dispersos, límites, tipos y propiedades por familia',()=>{
  assert.deepEqual(normalizeParameters({floors:2,rotation:0,wall:null},house),{});
  assert.deepEqual(normalizeParameters({floors:5,wall:'#AABBCC',opacity:40},house),{floors:5,wall:'#aabbcc',opacity:40});
  for(const p of [{floors:7},{floors:2.5},{wall:'"><script>'},{roof:'bad'},{seed:-1},{width:Infinity},{opacity:101},{material:['wood']},{unknown:1}])assert.throws(()=>normalizeParameters(p,house));
  assert.throws(()=>normalizeParameters({floors:3},lion));
  assert.deepEqual(normalizeParameters({floors:null,rotation:14},lion),{rotation:14});
  assert.equal(resolveParameters(catalog.find(a=>a.id==='building-tower'),{}).floors,5);
});
test('Los generadores son deterministas y cada parámetro de geometría modifica el SVG',()=>{
  for(const asset of parametricAssets)assert.equal(assetKind(asset),'building');
  for(const parameters of [{floors:5},{windows:6},{roof:'dome'},{wall:'#123456'},{roofColor:'#123456'},{trim:'#123456'},{damage:65}]){
    const a=parameterizedAsset(house,parameters).svg;
    assert.notEqual(a,house.svg);assert.equal(a,parameterizedAsset(house,parameters).svg);assert.doesNotMatch(a,/NaN|undefined|Infinity/);
  }
  assert.notEqual(parameterizedAsset(house,{damage:80,seed:1}).svg,parameterizedAsset(house,{damage:80,seed:2}).svg);
  assert.equal(parameterizedAsset(house,{}),house);
});
test('Color principal, acabados y variación funcionan sobre recursos anteriores',()=>{
  assert.ok(primaryColor(lion));
  assert.match(parameterizedAsset(lion,{primary:'#112233'}).svg,/#112233/);
  assert.notEqual(parameterizedAsset(lion,{material:'metal'}).svg,lion.svg);
  assert.notEqual(parameterizedAsset(lion,{weathering:70}).svg,lion.svg);
  const a=parameterizedAsset(lion,{variation:85,seed:1}).svg;
  assert.equal(a,parameterizedAsset(lion,{variation:85,seed:1}).svg);
  assert.notEqual(a,parameterizedAsset(lion,{variation:85,seed:2}).svg);
  const bird=catalog.find(a=>typeof a.drawFlight==='function');
  if(bird)assert.equal(parameterizedAsset(bird,{variation:70,seed:1}).drawFlight(.5),parameterizedAsset(bird,{variation:70,seed:1}).drawFlight(.5));
});
test('Persistencia, variante por proyecto y render compartido entre editor y exportación',()=>{
  const p=validateProject({scenes:[scene({floors:6,rotation:30,width:1.5,height:.5,opacity:40})],variants:[{id:'variant-a',name:'Torre baja',assetId:house.id,parameters:{floors:1}}]},catalog);
  assert.deepEqual(validateProject(JSON.parse(JSON.stringify(p)),catalog),p);
  const art=renderSceneLayers(p.scenes[0],0,catalog).figures;
  assert.match(art,/rotate\(30\) scale\(1.5 0.5\)/);assert.match(art,/opacity="0.4"/);
  assert.ok(renderProjectFrame(p,0,catalog).includes(art));
  assert.throws(()=>validateProject({...p,variants:[...p.variants,...p.variants]},catalog));
  assert.throws(()=>validateProject({...p,variants:[{...p.variants[0],assetId:'unknown'}]},catalog));
  assert.throws(()=>validateProject({scenes:[{...scene({}),animals:[{id:'lion',parameters:{floors:3}}]}]},catalog));
  const legacy=validateProject({scenes:[scene(undefined)]},catalog);assert.equal('parameters' in legacy.scenes[0].animals[0],false);
});
test('Todos los parámetros tienen representación en el esquema de IA y la demo es válida',()=>{
  const schema=parameterJsonSchema();assert.deepEqual(schema.required,Object.keys(schema.properties));assert.ok(schema.type.includes('null'));
  const preset=projectPresets.find(p=>p.id==='parametric-street');const p=validateProject(preset.project,catalog);
  for(const t of [0,1,6,8])assert.doesNotMatch(renderProjectFrame(p,t,catalog),/NaN|undefined|Infinity/);
});
