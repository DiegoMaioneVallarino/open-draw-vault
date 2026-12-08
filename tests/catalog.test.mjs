import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog, assetKind, searchAssets } from '../dist/catalog.mjs';
import { backgroundOptions, validateProject, renderScene } from '../dist/engine.mjs';
import { environmentArt } from '../dist/environments.mjs';
import { biomeLighting, renderBiomeLighting } from '../dist/biome-light.mjs';
import { moreFauna } from '../dist/more-fauna.mjs';
import { moreWorld } from '../dist/more-world.mjs';
import { moreBackgrounds } from '../dist/more-environments.mjs';
import { morePresets } from '../dist/more-presets.mjs';
import { projectPresets } from '../dist/presets.mjs';
import { particleOptions } from '../dist/particles.mjs';
import { filterOptions } from '../dist/visual-filters.mjs';
import { transitionOptions } from '../dist/transitions.mjs';
import { weatherOptions } from '../dist/weather.mjs';

const added = [...moreFauna, ...moreWorld];

function balanced(markup) {
  const stack = [];
  for (const [, closing, name, , selfClosing] of markup.matchAll(/<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*?)(\/?)>/g)) {
    if (selfClosing) continue;
    if (closing) { if (stack.pop() !== name) return false; } else stack.push(name);
  }
  return stack.length === 0;
}

test('Los recursos nuevos tienen identificadores únicos y arte válido', () => {
  const ids = catalog.map(asset => asset.id);
  assert.equal(new Set(ids).size, ids.length, 'identificadores duplicados en el catálogo');
  assert.ok(added.length >= 90);
  for (const asset of added) {
    assert.ok(asset.name && asset.group && /^#[0-9a-f]{6}$/i.test(asset.color), asset.id);
    assert.ok(asset.svg.length > 80, asset.id);
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(asset.svg), `${asset.id} contiene valores inválidos`);
    assert.ok(balanced(asset.svg), `${asset.id} tiene etiquetas sin cerrar`);
    assert.notEqual(assetKind(asset), undefined);
  }
});

test('Cada recurso se coloca en un grupo conocido y cumple los requisitos de su tipo', () => {
  for (const asset of moreWorld) {
    const kind = assetKind(asset);
    if (kind === 'tool') {
      assert.equal(asset.grip?.length, 2, asset.id);
      assert.equal(asset.tip?.length, 2, asset.id);
    }
    if (kind === 'vehicle') assert.equal(asset.seat?.length, 2, asset.id);
    if (kind === 'instrument') assert.ok(['strings', 'wind', 'ground'].includes(asset.playPose), asset.id);
  }
  for (const animal of moreFauna) assert.equal(assetKind(animal), 'animal', animal.id);
  for (const asset of added) if (asset.placement) {
    assert.ok(asset.placement.y >= 150 && asset.placement.y <= 540, asset.id);
    assert.ok(asset.placement.animation, asset.id);
  }
});

test('Los entornos nuevos tienen arte, efecto, luz y descripción', () => {
  assert.ok(moreBackgrounds.length >= 18);
  const known = new Set(particleOptions.map(option => option.id));
  for (const background of moreBackgrounds) {
    assert.ok(backgroundOptions.some(option => option.id === background.id), background.id);
    assert.ok(environmentArt[background.id]?.background.length > 300, background.id);
    assert.ok(balanced(environmentArt[background.id].background), `${background.id} tiene etiquetas sin cerrar`);
    assert.ok(environmentArt[background.id].effects(1.3).length > 0, background.id);
    assert.ok(biomeLighting[background.id], background.id);
    assert.ok(renderBiomeLighting(background.id, 72).length > 0, background.id);
    assert.ok(background.description.endsWith('.'), background.id);
    assert.ok(known.size > 0);
  }
  assert.equal(new Set(backgroundOptions.map(option => option.id)).size, backgroundOptions.length);
});

test('Las demostraciones nuevas usan identificadores válidos y se conservan al validar', () => {
  const particles = new Set(particleOptions.map(option => option.id));
  const filters = new Set(filterOptions.map(option => option.id));
  const exits = new Set(transitionOptions.map(option => option.id));
  const weather = new Set(weatherOptions.map(option => option.id));
  const backgrounds = new Set(backgroundOptions.map(option => option.id));
  assert.ok(morePresets.length >= 5);
  assert.equal(new Set(projectPresets.map(preset => preset.id)).size, projectPresets.length);
  for (const preset of morePresets) {
    const checked = validateProject(preset.project, catalog);
    assert.equal(checked.scenes.length, preset.project.scenes.length);
    preset.project.scenes.forEach((source, index) => {
      const scene = checked.scenes[index];
      assert.ok(backgrounds.has(source.background), source.background);
      assert.ok(filters.has(source.filter.type) && exits.has(source.transition.type));
      for (const particle of source.particles) assert.ok(particles.has(particle.type), particle.type);
      if (source.weather) assert.ok(weather.has(source.weather.end));
      assert.equal(scene.animals.length, source.animals.length, `${preset.id}: ${source.name}`);
      for (const figure of source.animals) assert.ok(catalog.some(asset => asset.id === figure.id), figure.id);
      for (const time of [0, 1.5, 4.9]) assert.ok(!/NaN|undefined/.test(renderScene(scene, time, catalog)));
    });
  }
});

test('La búsqueda encuentra los nombres y alias nuevos en español', () => {
  const find = query => searchAssets(catalog, query)[0]?.id;
  assert.equal(find('tlacuache'), 'opossum');
  assert.equal(find('cempasúchil'), 'flower-marigold');
  assert.equal(find('quetzal'), 'bird-quetzal');
  assert.equal(find('xoloitzcuintle'), 'xolo');
  assert.equal(find('guepardo'), 'cheetah');
  assert.equal(find('pirámide'), 'prop-pyramid');
  assert.equal(find('ofrenda'), 'prop-ofrenda');
  assert.equal(find('marimba'), 'instrument-marimba');
});
