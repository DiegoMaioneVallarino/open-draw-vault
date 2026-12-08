import { animals as baseAnimals } from './animals.mjs';
import { flowers } from './flowers.mjs';
import { insects } from './insects.mjs';
import { characters } from './characters.mjs';
import { landscapeObjects } from './landscape-objects.mjs';
import { props } from './props.mjs';
import { actionAssets } from './action-assets.mjs';
import { flyingAnimals } from './flying-animals.mjs';
import { people } from './people.mjs';
import { wildlife } from './wildlife.mjs';
import { morePeople } from './more-people.mjs';
import { instruments } from './instruments.mjs';

export const animals = [
  ...baseAnimals.map(animal => animal.id === 'butterfly' ? { ...animal, group: 'Insectos' } : animal),
  ...insects, ...flyingAnimals, ...wildlife,
];
export { flowers };
export const catalog = [...animals, ...flowers, ...characters, ...people, ...morePeople, ...landscapeObjects, ...props, ...actionAssets, ...instruments];

const groupKinds = new Map([
  ['Flores', 'flower'],
  ['Extraterrestres', 'alien'],
  ['Personas', 'person'],
  ['Árboles', 'tree'],
  ['Rocas', 'rock'],
  ['Objetos', 'prop'],
  ['Herramientas', 'tool'],
  ['Vehículos', 'vehicle'],
  ['Instrumentos', 'instrument'],
]);

export function assetKind(asset) {
  return groupKinds.get(asset.group) ?? 'animal';
}

function normalizeWords(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim()
    .replace(/^(?:la|las|el|los|un|una|unos|unas)\s+/, '');
}

export function searchAssets(assets, query) {
  const words = normalizeWords(query);
  if (!words) return assets;
  const terms = words.split(' ');
  return assets.map(asset => {
    const labels = [asset.name, ...(asset.aliases ?? []), asset.id, asset.group].map(normalizeWords);
    const joined = labels.join(' ');
    const rank = labels[0] === words ? 4 : labels.includes(words) ? 3 : labels.some(label => label.startsWith(words)) ? 2 :
      terms.every(term => joined.includes(term)) ? 1 : 0;
    return { asset, rank };
  }).filter(result => result.rank > 0).sort((left, right) => right.rank - left.rank).map(result => result.asset);
}
