import type { ReactiveControllerHost } from "lit";

type Send = (percent: number) => Promise<unknown>;

// Each card has one percentage slider. Keep only the newest unsent target
// while a slow device is responding. A release bypasses the normal delay.
export class LiveSlider {
  value?: number;
  error = "";
  private timer?: ReturnType<typeof setTimeout>;
  private pending?: {value: number; send: Send; final: boolean};
  private inFlight = false;
  private lastValue?: number;
  private nextAt = 0;
  private generation = 0;

  constructor(private host: ReactiveControllerHost) {
    host.addController({hostDisconnected: () => this.cancel()});
  }

  cancel() {
    clearTimeout(this.timer);
    this.generation++;
    this.pending = undefined;
    this.value = this.lastValue = undefined;
    this.nextAt = 0;
    this.inFlight = false;
    this.error = "";
    this.host.requestUpdate();
  }

  input(value: number, send: Send, live: boolean) {
    this.value = value;
    this.error = "";
    this.host.requestUpdate();
    if (live) {
      this.pending = {value, send, final: false};
      void this.flush();
    }
  }

  commit(value: number, send: Send) {
    this.value = value;
    this.pending = {value, send, final: true};
    return this.flush();
  }

  private async flush(): Promise<void> {
    clearTimeout(this.timer);
    if (this.inFlight || !this.pending) return;
    const {value, send, final} = this.pending;
    const wait = this.nextAt - performance.now();
    if (!final && wait > 0) {
      this.timer = setTimeout(() => void this.flush(), Math.ceil(wait));
      return;
    }
    this.pending = undefined;
    const generation = this.generation;
    if (this.lastValue !== value) {
      this.inFlight = true;
      this.nextAt = performance.now() + 100;
      try {
        await send(value);
        if (generation !== this.generation) return;
        this.lastValue = value;
        this.error = "";
      } catch (err) {
        if (generation !== this.generation) return;
        this.lastValue = undefined;
        if (final) this.error = (err as Error)?.message || "Could not update device.";
      }
      this.inFlight = false;
    }
    if (this.pending) return this.flush();
    if (final) {
      this.lastValue = this.value = undefined;
      this.host.requestUpdate();
    }
  }
}
