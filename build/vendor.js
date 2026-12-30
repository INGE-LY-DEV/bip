// Prépare vendor/ : transformers.js branché sur le moteur ONNX en WebAssembly simple (sans WebGPU, plus léger).
const fs = require('fs'); fs.mkdirSync('vendor', { recursive: true });
const ort = 'node_modules/onnxruntime-web/dist/', tf = fs.readFileSync('node_modules/@huggingface/transformers/dist/transformers.web.min.js', 'utf8');
const avec = 'from"onnxruntime-web/webgpu"'; if (!tf.includes(avec)) throw new Error('import onnxruntime introuvable');
fs.writeFileSync('vendor/transformers.web.min.js', tf.replace(avec, 'from"./ort.wasm.bundle.min.mjs"'));
for (const f of ['ort.wasm.bundle.min.mjs', 'ort-wasm-simd-threaded.wasm', 'ort-wasm-simd-threaded.mjs']) fs.copyFileSync(ort + f, 'vendor/' + f);
