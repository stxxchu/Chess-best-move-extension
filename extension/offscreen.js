const ENGINE = { name: 'Stockfish 14.1', url: 'engine/stockfish-14.1.js#stockfish-14.1.wasm' };

function startEngine() {
  if (!self.crossOriginIsolated) throw new Error('the engine needs cross-origin isolation');
  const threads = Math.max(1, Math.min((navigator.hardwareConcurrency || 2) - 1, 32));
  return { engine: new Engine(ENGINE.url, { threads, hash: 128 }), info: { name: ENGINE.name, threads } };
}

const ready = Promise.resolve().then(startEngine);

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.target !== 'offscreen' || msg.type !== 'analyze') return;
  const onProgress = msg.tabId === undefined ? null : progress => {
    chrome.runtime.sendMessage({ target: 'bg', type: 'progress', tabId: msg.tabId, seq: msg.seq, ...progress }).catch(() => {});
  };
  ready
    .then(({ engine, info }) => engine.analyze(msg.fen, { movetime: msg.movetime, multipv: msg.multipv, onProgress }).then(res => ({ ok: true, engine: info, ...res })))
    .then(sendResponse)
    .catch(e => sendResponse({ ok: false, error: String(e && e.message || e) }));
  return true;
});
