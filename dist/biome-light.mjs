export const biomeLighting = {
  ocean: { name: 'Azul submarino', color: '#69d4dd' },
  abyss: { name: 'Azul abisal', color: '#718dde' },
  cosmos: { name: 'Reflejo violeta', color: '#c9a8f3' },
  arctic: { name: 'Reflejo de hielo', color: '#b9e9f7' },
  volcanic: { name: 'Resplandor de lava', color: '#ed9076' },
  savanna: { name: 'Luz dorada', color: '#e9ba79' },
  forest: { name: 'Reflejo del follaje', color: '#9dc798' },
  desert: { name: 'Luz del desierto', color: '#e7ad82' },
  night: { name: 'Luz de luna', color: '#a1ade7' },
};

const profiles = {
  ocean: { saturation: .50, gain: [.59, .88, 1.03], ambient: [.018, .075, .155] },
  abyss: { saturation: .44, gain: [.43, .60, .77], ambient: [.022, .071, .140] },
  cosmos: { saturation: .72, gain: [.88, .78, .91], ambient: [.056, .039, .083] },
  arctic: { saturation: .64, gain: [.86, .92, .94], ambient: [.035, .056, .060] },
  volcanic: { saturation: .82, gain: [.93, .71, .65], ambient: [.047, .025, .032] },
  savanna: { saturation: .91, gain: [.96, .90, .73], ambient: [.028, .025, .014] },
  forest: { saturation: .76, gain: [.77, .92, .79], ambient: [.035, .058, .039] },
  desert: { saturation: .73, gain: [.97, .79, .62], ambient: [.028, .039, .035] },
  night: { saturation: .49, gain: [.55, .64, .80], ambient: [.027, .034, .092] },
};

const luminance = [.2126, .7152, .0722];
const numericMatrix = coefficients => coefficients.map(value => Number(value.toFixed(5))).join(' ');

export function renderBiomeLighting(background, strength) {
  const mix = Number.isFinite(strength) ? Math.min(100, Math.max(0, strength)) / 100 : 0;
  if (mix === 0 || !Object.hasOwn(profiles, background)) return '';

  const { saturation, gain, ambient } = profiles[background];
  // Desaturate toward luminance, then apply the hue of the direct and ambient
  // light. Interpolating with identity gives the strength control a linear response.
  const rgbRows = gain.map((channelGain, output) => [
    ...luminance.map((luma, input) => {
      const identity = output === input ? 1 : 0;
      const lit = channelGain * (saturation * identity + (1 - saturation) * luma);
      return lit * mix + identity * (1 - mix);
    }),
    0,
    ambient[output] * mix,
  ]);
  const matrix = numericMatrix([...rgbRows.flat(), 0, 0, 0, 1, 0]);

  return `<defs><filter id="fauna-biome-light" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${matrix}"/></filter></defs>`;
}
