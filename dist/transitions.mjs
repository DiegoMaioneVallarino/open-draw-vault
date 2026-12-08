export const transitionOptions = [
  { id: 'cut', name: 'Corte', description: 'Pasa de inmediato a la siguiente escena.' },
  { id: 'dissolve', name: 'Fundido encadenado', description: 'Mezcla gradualmente las dos escenas.' },
  { id: 'wipe', name: 'Cortinilla', description: 'Revela la siguiente escena de izquierda a derecha.' },
  { id: 'fade', name: 'Fundido a negro', description: 'Oscurece la imagen antes de abrir la siguiente escena.' },
  { id: 'iris', name: 'Iris', description: 'Revela la siguiente escena a partir de un círculo central.' },
  { id: 'slide', name: 'Deslizamiento', description: 'La siguiente escena entra desplazando a la anterior.' },
];

const defaultTransition = { type: 'cut', duration: 0.8 };

export function normalizeTransition(value) {
  if (value === undefined) return { ...defaultTransition };
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('La transición debe ser un objeto.');
  }
  const { type = defaultTransition.type, duration = defaultTransition.duration } = value;
  if (!transitionOptions.some(option => option.id === type)) {
    throw new Error('El tipo de transición no existe.');
  }
  if (!Number.isFinite(duration) || duration < 0.25 || duration > 3) {
    throw new Error('La transición debe durar entre 0,25 y 3 segundos.');
  }
  return { type, duration };
}

export function effectiveTransitionDuration(scene) {
  if (!scene?.transition || scene.transition.type === 'cut') return 0;
  return Math.min(scene.transition.duration, scene.duration);
}

export function namespaceSvg(markup, prefix) {
  // Keep resource references local when SVGs share a document.
  return markup.replace(/(\bid="|\burl\(#|\bhref="#)([a-z][\w:.-]*)(?=["\)])/gi, (_, attribute, id) => attribute + prefix + '-' + id);
}

const rounded = value => Number(value.toFixed(4));

export function renderTransition(type, from, to, progress, width, height) {
  if (type === 'cut' || progress <= 0) return from;
  if (progress >= 1) return to;

  const outgoing = namespaceSvg(from, 'fauna-outgoing');
  const incoming = namespaceSvg(to, 'fauna-incoming');
  const amount = progress * progress * (3 - 2 * progress);

  if (type === 'dissolve') {
    return outgoing + '<g opacity="' + rounded(amount) + '">' + incoming + '</g>';
  }
  if (type === 'fade') {
    const darkness = rounded(1 - Math.abs(2 * amount - 1));
    return (amount < .5 ? outgoing : incoming) +
      '<rect width="' + width + '" height="' + height + '" fill="#101015" opacity="' + darkness + '"/>';
  }
  if (type === 'slide') {
    const offset = rounded(width * amount);
    return '<g transform="translate(' + -offset + ' 0)">' + outgoing + '</g>' +
      '<g transform="translate(' + rounded(width - offset) + ' 0)">' + incoming + '</g>';
  }
  const shape = type === 'iris'
    ? '<circle cx="' + width / 2 + '" cy="' + height / 2 + '" r="' + rounded(Math.hypot(width, height) * amount / 2) + '"/>'
    : '<rect width="' + rounded(width * amount) + '" height="' + height + '"/>';
  return outgoing + '<defs><clipPath id="fauna-transition-clip">' + shape + '</clipPath></defs>' +
    '<g clip-path="url(#fauna-transition-clip)">' + incoming + '</g>';
}
