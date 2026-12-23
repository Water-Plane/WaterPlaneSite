import { createEngine, fly, type Engine } from './engine';

let engine: Engine | null = null;

/** First message carries the canvas; later ones are resizes. Replies with fly's start time, or 0 if WebGL failed. */
self.onmessage = ({ data }: MessageEvent<{ canvas?: OffscreenCanvas; w: number; h: number; dpr: number }>) => {
  try {
    if (data.canvas) engine = createEngine(data.canvas);
    if (!engine) throw 0;
    engine.size(data.w, data.h, data.dpr);
    if (data.canvas) fly(engine, (epoch) => self.postMessage(epoch));
  } catch {
    self.postMessage(0);
  }
};
