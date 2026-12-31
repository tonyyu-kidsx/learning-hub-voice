# learning-hub-voice
Speech files for the J&J Learning Space coach. The speech is made on the user's own computer.
- Kokoro-82M v1.0 (English) and v1.1-zh (Chinese), quantized ONNX by onnx-community, Apache-2.0. The voices folder has one style file for each voice. Model files are split: join m0, m1, ... in order.
- kokoro-js 1.2.1 (Apache-2.0), with Transformers.js and ONNX Runtime Web (ort-wasm files from @huggingface/transformers 3.5.1, Apache-2.0 / MIT)
- pinyin-pro 3.29.5 (MIT)
- zh.js: text to sound signs, our own code
