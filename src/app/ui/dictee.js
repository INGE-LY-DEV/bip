import { pipeline, env } from './vendor/transformers.web.min.js';
env.allowRemoteModels = false; env.allowLocalModels = true; env.localModelPath = '/modele/';
env.useBrowserCache = false; env.useWasmCache = false;
env.backends.onnx.wasm.wasmPaths = new URL('./vendor/', self.location.href).href;
env.backends.onnx.wasm.numThreads = self.crossOriginIsolated ? Math.min(6, Math.max(1, navigator.hardwareConcurrency - 2)) : 1;
const moteur = pipeline('automatic-speech-recognition', 'whisper-small', { dtype: 'q8', device: 'wasm' });
moteur.catch(() => {});
self.onmessage = async e => {
  try { self.postMessage({ texte: (await (await moteur)(e.data, { language: 'french', task: 'transcribe' })).text }); }
  catch (err) { self.postMessage({ erreur: String(err) }); }
};
