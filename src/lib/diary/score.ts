import type { Echoes } from "./store";

type Voice = {
  osc: OscillatorNode;
  gain: GainNode;
};

const ROOT: Record<string, number> = {
  cover: 98,
  I: 110,
  II: 87.31,
  III: 73.42,
  "—": 82.41,
};

export class MarginScore {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private voices: Voice[] = [];
  playing = false;

  async start(): Promise<void> {
    if (this.playing) return;
    const ctx = new AudioContext();
    this.ctx = ctx;
    if (ctx.state === "suspended") await ctx.resume();
    const master = ctx.createGain();
    master.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 880;
    filter.Q.value = 0.35;
    filter.connect(master);
    master.connect(ctx.destination);
    this.master = master;
    this.filter = filter;
    const partials = [1, 1.5, 1.2, 2, 3];
    partials.forEach((ratio, index) => {
      const osc = ctx.createOscillator();
      osc.type = index === 1 ? "triangle" : "sine";
      osc.frequency.value = 98 * ratio;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.04 + index * 0.025;
      const depth = ctx.createGain();
      depth.gain.value = index === 0 ? 0.03 : 0.015;
      lfo.connect(depth);
      depth.connect(gain.gain);
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      lfo.start();
      this.voices.push({ osc, gain });
    });
    this.playing = true;
    master.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 1.4);
  }

  stop(): void {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) {
      this.playing = false;
      return;
    }
    const voices = this.voices;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.35);
    window.setTimeout(() => {
      voices.forEach((voice) => {
        try {
          voice.osc.stop();
        } catch {
          /* already stopped */
        }
      });
      void ctx.close();
    }, 400);
    this.voices = [];
    this.ctx = null;
    this.master = null;
    this.filter = null;
    this.playing = false;
  }

  async toggle(): Promise<boolean> {
    if (this.playing) {
      this.stop();
      return false;
    }
    await this.start();
    return true;
  }

  setScene(episode: string, echoes: Echoes): void {
    const ctx = this.ctx;
    const filter = this.filter;
    const master = this.master;
    if (!ctx || !filter || !master || !this.playing || this.voices.length === 0) return;
    const now = ctx.currentTime;
    const root = ROOT[episode] ?? ROOT.cover;
    const third = echoes.mercy > 0 ? 1.25 : 1.2;
    const fourth = echoes.chain > 0 ? 1.059 : 2;
    const fifth = echoes.bond > 0 ? 3 : 2;
    const ratios = [1, 1.498, third, fourth, fifth];
    const levels = [0.22, 0.1, 0.08, echoes.chain > 0 ? 0.045 : 0.06, echoes.bond > 0 ? 0.04 : 0.03];
    this.voices.forEach((voice, index) => {
      voice.osc.frequency.linearRampToValueAtTime(root * ratios[index], now + 0.8);
      voice.gain.gain.linearRampToValueAtTime(levels[index] + (echoes.force > 1 ? 0.02 : 0), now + 0.8);
    });
    const open = echoes.silence > 1 ? 520 : episode === "III" ? 640 : episode === "II" ? 980 : 1200;
    filter.frequency.linearRampToValueAtTime(open, now + 0.9);
    const volume = Math.max(0.05, 0.12 - Math.max(0, echoes.silence) * 0.012);
    master.gain.linearRampToValueAtTime(volume, now + 0.8);
  }
}

export const score = new MarginScore();
