import { createEngine, fly, type Engine } from './engine';

let engine: Engine | null = null;

type Message = { canvas?: OffscreenCanvas; go?: boolean; w: number; h: number; dpr: number };

/** `canvas` prepares the jet, `go` flies it, anything else is a resize. Replies with the start time, -1 if too slow, 0 if WebGL failed. */
self.onmessage = ({ data }: MessageEvent<Message>) => {
  try {
    if (data.canvas) engine = createEngine(data.canvas);
    if (!engine) throw 0;
    if (data.go) {
      fly(engine, (epoch) => self.postMessage(epoch));
      return;
    }
    engine.size(data.w, data.h, data.dpr);
    if (data.canvas && !engine.warm()) self.postMessage(-1);
  } catch {
    self.postMessage(0);
  }
};
