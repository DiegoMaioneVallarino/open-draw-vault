export const filterOptions = [
  { id: 'none', name: 'Sin filtro', color: '#b5c5af', description: 'Colores originales de la escena.' },
  { id: 'warm', name: 'Cálido', color: '#e5ad74', description: 'Luz dorada y tonos anaranjados.' },
  { id: 'cool', name: 'Frío', color: '#8dc6e2', description: 'Un tinte azul suave en toda la escena.' },
  { id: 'sepia', name: 'Sepia', color: '#c49b70', description: 'Tonos tostados de fotografía antigua.' },
  { id: 'mono', name: 'Blanco y negro', color: '#d7d9d5', description: 'Escala de grises que conserva las diferencias de luminosidad.' },
  { id: 'contrast', name: 'Contraste', color: '#b8c99c', description: 'Sombras más profundas y luces más vivas.' },
  { id: 'pastel', name: 'Pastel', color: '#e4b7d0', description: 'Sombras claras y colores suaves.' },
  { id: 'film', name: 'Cine', color: '#90aab9', description: 'Sombras azuladas y luces de color melocotón.' },
  { id: 'neon', name: 'Neón', color: '#cbb0f6', description: 'Colores intensos y reflejos azules y violetas.' },
];

const filterTypes = new Set(filterOptions.map(({ id }) => id));
const defaults = { type: 'none', strength: 75 };
const defaultId = 'fauna-scene-filter';

export function normalizeFilter(value) {
  if (value === undefined) return { ...defaults };
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('El filtro visual debe ser un objeto.');
  }
  const { type = defaults.type, strength = defaults.strength } = value;
  if (!filterTypes.has(type)) throw new Error('El tipo de filtro visual no es válido.');
  if (!Number.isInteger(strength) || strength < 0 || strength > 100) {
    throw new Error('La intensidad del filtro visual debe ser un entero de 0 a 100.');
  }
  return { type, strength };
}

const luminance = [.2126, .7152, .0722];
const unitGain = [1, 1, 1];
const black = [0, 0, 0];

function colorGrade(saturation, gain = unitGain, lift = black) {
  return gain.map((amplitude, channel) => [
    ...luminance.map((value, index) =>
      amplitude * ((1 - saturation) * value + (index === channel ? saturation : 0))),
    0,
    lift[channel],
  ]);
}

const contrastCurve = [0, .037, .119, .261, .5, .739, .881, .963, 1];
const grades = {
  warm: { rows: colorGrade(1.07, [1.06, 1.005, .81], [.035, .014, -.012]) },
  cool: { rows: colorGrade(.88, [.81, .962, 1.062], [-.009, .02, .037]) },
  sepia: { rows: colorGrade(.07, [1.01, .893, .705], [.048, .027, .013]) },
  mono: { rows: colorGrade(0) },
  contrast: { rows: colorGrade(1.16), curves: [contrastCurve, contrastCurve, contrastCurve] },
  pastel: { rows: colorGrade(.62, [.72, .73, .768], [.226, .213, .231]) },
  film: {
    rows: colorGrade(.88),
    curves: [
      [.027, .102, .191, .325, .499, .675, .809, .924, .991],
      [.070, .159, .255, .382, .504, .622, .742, .857, .953],
      [.100, .206, .312, .423, .530, .617, .709, .801, .891],
    ],
  },
  neon: {
    rows: [
      [1.19, -.065, .16, 0, -.072],
      [-.125, 1.01, .16, 0, -.047],
      [.055, .227, 1.19, 0, -.017],
    ],
    curves: [
      [.035, .052, .130, .260, .540, .790, .940, .980, 1],
      [.015, .032, .136, .286, .510, .720, .880, .960, 1],
      [.085, .145, .290, .460, .640, .820, .950, .990, 1],
    ],
  },
};

const serialize = numbers => numbers.map(number => Number(number.toFixed(5))).join(' ');

function blendGrade(rows, mix) {
  return rows.flatMap((row, channel) => row.map((coefficient, index) =>
    mix * coefficient + (channel === index ? 1 - mix : 0),
  )).concat(0, 0, 0, 1, 0);
}

function transferCurves(curves, mix) {
  if (!curves) return '';
  const channels = ['R', 'G', 'B'];
  const rgb = curves.map((curve, index) => {
    const name = `feFunc${channels[index]}`;
    const values = curve.map((value, step) => value * mix + (1 - mix) * step / (curve.length - 1));
    return `<${name} type="table" tableValues="${serialize(values)}"/>`;
  }).join('');
  return `<feComponentTransfer>${rgb}<feFuncA type="identity"/></feComponentTransfer>`;
}

export function renderFilterDefinition(filter, id = defaultId) {
  if (!filter || !Object.hasOwn(grades, filter.type) || !Number.isFinite(filter.strength)) return '';
  const mix = Math.max(0, Math.min(100, filter.strength)) / 100;
  if (!mix) return '';
  if (typeof id !== 'string' || !/^[A-Za-z_][A-Za-z0-9._-]*$/.test(id)) {
    throw new Error('El identificador del filtro SVG no es válido.');
  }

  const { rows, curves } = grades[filter.type];
  const coefficients = serialize(blendGrade(rows, mix));
  return `<defs><filter id="${id}" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${coefficients}"/>${transferCurves(curves, mix)}</filter></defs>`;
}

export function applyVisualFilter(markup, filter, id = defaultId) {
  const definition = renderFilterDefinition(filter, id);
  return definition ? `${definition}<g filter="url(#${id})">${markup}</g>` : markup;
}
