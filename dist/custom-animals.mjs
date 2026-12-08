import { catalog } from './catalog.mjs';

const svgNamespace = 'http://www.w3.org/2000/svg';
const xmlnsNamespace = 'http://www.w3.org/2000/xmlns/';
const maxBytes = 80 * 1024;
const allowedGroups = new Set(catalog.map(({ group }) => group));
const metadata = new Set(['title', 'desc', 'metadata']);
const identifiers = new Set(['id', 'class', 'version']);
const geometry = new Map([
  ['g', new Set()],
  ['path', new Set(['d'])],
  ['rect', new Set(['x', 'y', 'width', 'height', 'rx', 'ry'])],
  ['circle', new Set(['cx', 'cy', 'r'])],
  ['ellipse', new Set(['cx', 'cy', 'rx', 'ry'])],
  ['line', new Set(['x1', 'x2', 'y1', 'y2'])],
  ['polyline', new Set(['points'])],
  ['polygon', new Set(['points'])],
]);

const numberPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
const lengthPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?(?:px)?$/i;
const colorPattern = /^(?:#[0-9a-f]{3,4}|#[0-9a-f]{6}|#[0-9a-f]{8}|[a-z]+|(?:rgb|hsl)a?\([\d.,%\s+/\-]+\))$/i;
const transformSizes = new Map([
  ['matrix', [6]], ['translate', [1, 2]], ['scale', [1, 2]],
  ['rotate', [1, 3]], ['skewX', [1]], ['skewY', [1]],
]);

function number(value) {
  return numberPattern.test(value) ? Number(value) : NaN;
}

function numberList(value) {
  const values = value.trim().split(/[\s,]+/).map(number);
  return values.every(Number.isFinite) ? values : [];
}

function isLength(value) {
  return lengthPattern.test(value) && Number.isFinite(Number(value.replace(/px$/i, '')));
}

function isOpacity(value) {
  const opacity = number(value);
  return opacity >= 0 && opacity <= 1;
}

function isTransform(value) {
  let end = 0;
  for (const match of value.matchAll(/([A-Za-z]+)\s*\(([^()]*)\)/g)) {
    if (!/^[\s,]*$/.test(value.slice(end, match.index))) return false;
    if (!transformSizes.get(match[1])?.includes(numberList(match[2]).length)) return false;
    end = match.index + match[0].length;
  }
  return end > 0 && /^\s*$/.test(value.slice(end));
}

const presentation = new Map([
  ['fill', value => colorPattern.test(value)],
  ['stroke', value => colorPattern.test(value)],
  ['fill-rule', value => /^(nonzero|evenodd)$/.test(value)],
  ['opacity', isOpacity], ['fill-opacity', isOpacity], ['stroke-opacity', isOpacity],
  ['stroke-width', isLength], ['stroke-dashoffset', isLength],
  ['stroke-dasharray', value => value === 'none' || numberList(value).length > 0],
  ['stroke-linecap', value => /^(butt|round|square)$/.test(value)],
  ['stroke-linejoin', value => /^(miter|round|bevel)$/.test(value)],
  ['stroke-miterlimit', value => Number.isFinite(number(value))],
  ['transform', isTransform],
]);

function isGeometry(name, value) {
  if (name === 'd') {
    return /^[mM][mMlLhHvVcCsSqQtTaAzZeE0-9.,+\s-]*$/.test(value) && /\d/.test(value);
  }
  if (name === 'points') {
    const points = numberList(value);
    return points.length >= 4 && points.length % 2 === 0;
  }
  return isLength(value);
}

function attributes(element, names, isRoot = false) {
  const kept = [];
  for (const attribute of element.attributes) {
    const { name, namespaceURI } = attribute;
    if (namespaceURI === xmlnsNamespace) continue;
    if (namespaceURI) throw new Error(`El atributo «${name}» del SVG no está admitido.`);
    if (identifiers.has(name)) continue;
    if (isRoot && ['viewBox', 'width', 'height', 'preserveAspectRatio'].includes(name)) continue;
    const value = attribute.value.trim();
    const validator = presentation.get(name);
    if (validator ? validator(value) : names.has(name) && isGeometry(name, value)) {
      kept.push([name, value]);
    } else {
      throw new Error(`El atributo «${name}» del SVG no está admitido o tiene un valor inválido.`);
    }
  }
  return kept.sort().map(([name, value]) => ` ${name}="${value}"`).join('');
}

function geometryMarkup(element, namespace, remaining) {
  if (element.namespaceURI !== namespace) throw new Error('El SVG contiene elementos de otro formato.');
  const tag = element.localName;
  if (metadata.has(tag)) return '';
  const names = geometry.get(tag);
  if (!names) throw new Error(`El elemento «${tag}» del SVG no está admitido. Usa formas vectoriales básicas.`);
  if (--remaining.nodes < 0 || remaining.depth > 40) throw new Error('El SVG contiene demasiadas formas o grupos anidados.');
  const attrs = attributes(element, names);
  if (tag !== 'g') {
    if (element.children.length) throw new Error(`El elemento «${tag}» debe contener solo su geometría.`);
    return `<${tag}${attrs}/>`;
  }
  remaining.depth += 1;
  const children = Array.from(element.children, child => geometryMarkup(child, namespace, remaining)).join('');
  remaining.depth -= 1;
  return `<g${attrs}>${children}</g>`;
}

function getViewBox(root) {
  if (root.hasAttribute('viewBox')) return numberList(root.getAttribute('viewBox'));
  const width = root.getAttribute('width')?.trim() ?? '';
  const height = root.getAttribute('height')?.trim() ?? '';
  if (isLength(width) && isLength(height)) {
    return [0, 0, Number(width.replace(/px$/i, '')), Number(height.replace(/px$/i, ''))];
  }
  return [];
}

function customId(name, group, source) {
  const slug = name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28) || 'animal';
  let hash = 0xcbf29ce484222325n;
  for (const byte of new TextEncoder().encode(JSON.stringify([name, group, source]))) {
    hash = BigInt.asUintN(64, (hash ^ BigInt(byte)) * 0x100000001b3n);
  }
  return `custom-${slug}-${hash.toString(36)}`;
}

export function parseCustomAnimal({ name, group, source }) {
  const label = typeof name === 'string' ? name.trim().normalize('NFC') : '';
  if (!label || label.length > 60 || /[\u0000-\u001f\u007f]/.test(label)) {
    throw new Error('Escribe un nombre de entre 1 y 60 caracteres para la ilustración.');
  }
  if (!allowedGroups.has(group)) throw new Error('Elige una categoría para el animal.');
  if (typeof source !== 'string' || !source.trim()) throw new Error('Añade un archivo SVG o pega su código.');
  if (new TextEncoder().encode(source).length > maxBytes) throw new Error('El SVG debe ocupar como máximo 80 KB.');
  if (/<!DOCTYPE/i.test(source) || /<\?(?!xml\s)/i.test(source)) {
    throw new Error('Elimina el tipo de documento y las instrucciones de procesamiento del SVG.');
  }

  const parsed = new DOMParser().parseFromString(source, 'image/svg+xml');
  const root = parsed.documentElement;
  if (root?.localName !== 'svg' || parsed.doctype || parsed.getElementsByTagName('parsererror').length) {
    throw new Error('El archivo debe contener un SVG válido.');
  }
  if (root.namespaceURI && root.namespaceURI !== svgNamespace) throw new Error('El espacio de nombres del archivo SVG no es válido.');
  const viewBox = getViewBox(root);
  const [x, y, width, height] = viewBox;
  if (viewBox.length !== 4 || width <= 0 || height <= 0) {
    throw new Error('El SVG debe tener un viewBox válido o un ancho y alto positivos.');
  }
  const scale = Math.min(200 / width, 160 / height);
  const offsetX = (200 - width * scale) / 2 - x * scale;
  const offsetY = (160 - height * scale) / 2 - y * scale;
  if (scale <= 0 || ![scale, offsetX, offsetY].every(Number.isFinite)) {
    throw new Error('Las dimensiones del SVG están fuera del rango admitido.');
  }
  const attrs = attributes(root, new Set(), true);
  const remaining = { nodes: 1600, depth: 0 };
  const markup = Array.from(root.children, element => geometryMarkup(element, root.namespaceURI, remaining)).join('');
  if (!/<(?:path|rect|circle|ellipse|line|polyline|polygon)\b/.test(markup)) {
    throw new Error('El SVG debe contener al menos una forma vectorial.');
  }
  const sanitized = `<svg xmlns="${svgNamespace}" viewBox="${viewBox.join(' ')}"${attrs}>${markup}</svg>`;
  if (new TextEncoder().encode(sanitized).length > maxBytes) throw new Error('El SVG debe ocupar como máximo 80 KB.');
  const svg = `<g transform="matrix(${scale} 0 0 ${scale} ${offsetX} ${offsetY})"><g${attrs}>${markup}</g></g>`;
  return { id: customId(label, group, sanitized), name: label, group, color: '#A8AE89', svg, source: sanitized };
}
