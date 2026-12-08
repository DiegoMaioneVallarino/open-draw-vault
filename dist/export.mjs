import { canvasWidth, canvasHeight, durationOf, renderProjectFrame, renderScene, sceneAt } from './engine.mjs';

const framesPerSecond = 30;
const frameInterval = 1000 / framesPerSecond;

function filename(title, extension) {
  const slug = String(title ?? '').normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 90);
  return `${slug || 'fauna-studio'}.${extension}`;
}

function saveFile(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

const xmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };

function svgBlob(name, markup) {
  const title = String(name ?? '').replace(/[&<>]/g, character => xmlEntities[character]);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="${canvasHeight}" viewBox="0 0 ${canvasWidth} ${canvasHeight}"><title>${title}</title>${markup}</svg>`;
  return new Blob([svg], { type: 'image/svg+xml' });
}

export function downloadJSON(project) {
  const blob = new Blob([`${JSON.stringify(project, null, 2)}\n`], { type: 'application/json' });
  saveFile(blob, filename(project.title, 'json'));
}

export function downloadSVG(scene, time, animals) {
  saveFile(svgBlob(scene.name, renderScene(scene, time, animals)), filename(scene.name, 'svg'));
}

export function downloadProjectSVG(project, time, assets) {
  const name = sceneAt(project, time)?.scene?.name ?? project.title;
  saveFile(svgBlob(name, renderProjectFrame(project, time, assets)), filename(name, 'svg'));
}

function cancellationError() {
  return new DOMException('Exportación cancelada.', 'AbortError');
}

function checkCancellation(signal) {
  if (signal?.aborted) throw cancellationError();
}

function loadFrame(url, signal) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const clear = () => {
      image.onload = null;
      image.onerror = null;
      signal?.removeEventListener('abort', cancel);
    };
    const cancel = () => {
      clear();
      reject(cancellationError());
    };
    image.onload = () => {
      clear();
      resolve(image);
    };
    image.onerror = () => {
      clear();
      reject(new Error('No se pudo dibujar un fotograma del proyecto.'));
    };
    signal?.addEventListener('abort', cancel, { once: true });
    image.src = url;
  });
}

async function drawFrame(context, project, time, assets, signal) {
  checkCancellation(signal);
  const markup = renderProjectFrame(project, time, assets);
  const url = URL.createObjectURL(svgBlob(project.title, markup));
  try {
    const image = await loadFrame(url, signal);
    checkCancellation(signal);
    context.drawImage(image, 0, 0, canvasWidth, canvasHeight);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function collectVideo(recorder) {
  const chunks = [];
  return new Promise((resolve, reject) => {
    recorder.addEventListener('dataavailable', event => {
      if (event.data.size) chunks.push(event.data);
    });
    recorder.addEventListener('stop', () => {
      if (!chunks.length) {
        reject(new Error('La grabación no produjo un archivo de vídeo.'));
        return;
      }
      resolve(new Blob(chunks, { type: recorder.mimeType || 'video/webm' }));
    }, { once: true });
    recorder.addEventListener('error', () => {
      reject(new Error('El navegador interrumpió la grabación del vídeo.'));
    }, { once: true });
  });
}

function webmType() {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') return '';
  return ['video/webm;codecs=vp8', 'video/webm;codecs=vp9', 'video/webm']
    .find(type => MediaRecorder.isTypeSupported(type));
}

export async function downloadVideo(project, assets, { onProgress, signal } = {}) {
  checkCancellation(signal);
  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const mimeType = webmType();
  const context = canvas.getContext('2d', { alpha: false });
  if (!mimeType || !context || typeof canvas.captureStream !== 'function') {
    throw new Error('Tu navegador no admite la grabación WebM. Abre el estudio en una versión reciente de Chrome, Edge o Firefox.');
  }

  const duration = durationOf(project) * 1000;
  if (!Number.isFinite(duration) || duration <= 0) throw new Error('Añade una escena antes de exportar el vídeo.');
  await drawFrame(context, project, 0, assets, signal);

  const stream = canvas.captureStream(framesPerSecond);
  let recorder;
  try {
    recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4_000_000 });
    const recording = collectVideo(recorder);
    // A recording error can arrive while a frame is still loading.
    recording.catch(() => {});
    recorder.start(1000);
    onProgress?.(0);

    const startTime = performance.now();
    let lastProgress = 0;
    let elapsed = 0;
    while (elapsed < duration) {
      if (recorder.state !== 'recording') {
        await recording;
        throw new Error('La grabación terminó antes de que acabara la animación.');
      }
      await drawFrame(context, project, elapsed / 1000, assets, signal);
      const progress = elapsed / duration;
      if (progress - lastProgress >= 0.01) {
        onProgress?.(progress);
        lastProgress = progress;
      }
      const nextFrameTime = startTime + Math.min(elapsed + frameInterval, duration);
      await new Promise(resolve => setTimeout(resolve, Math.max(0, nextFrameTime - performance.now())));
      checkCancellation(signal);
      elapsed = performance.now() - startTime;
    }

    if (recorder.state === 'recording') recorder.stop();
    const video = await recording;
    checkCancellation(signal);
    saveFile(video, filename(project.title, 'webm'));
    onProgress?.(1);
  } finally {
    if (recorder && recorder.state !== 'inactive') recorder.stop();
    for (const track of stream.getTracks()) track.stop();
  }
}
