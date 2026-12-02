/**
 * Traditional Bangla wedding dhol music, played live with the Web Audio API:
 * an original rhythm, no audio file or recording needed.
 *
 *  - Dhol: deep bass skin (dagga) + sharp treble skin (tilli), with flams
 *    and a drum roll at the end of every 8 bars, like a dholi at a Gaye Holud
 *  - Kansar (bell-metal plate) keeping the beat, as in Bengali dhak bands
 *  - Jhanj (small cymbals) on the off-beats
 *  - Slight human timing and loudness variation so it doesn't sound robotic
 *
 * If song files are added in /public/music, useWeddingMusic plays those instead.
 */

const BPM = 104;
const STEPS = 16; // sixteenth notes per bar
const LOOKAHEAD = 0.3;
const TICK_MS = 40;

/**
 * Per-step hits. B = bass, t = treble, T = accented treble, F = flam,
 * R = roll stroke (soft treble), "." = rest. Letters can combine ("BT").
 */
type Bar = string[];

const bar = (s: string): Bar => s.split(" ");

// Opening call: a few slow bass strokes before the groove starts.
const INTRO = bar("BT . . . . . . . BT . . . T . T .");
// Main dhol chal (groove) and a variation.
const CHAL_A = bar("BT . t t B . t . BT . t B t . F t");
const CHAL_B = bar("BT . t B t . Bt t BT . t t B . t t");
// End-of-phrase roll that builds up into the next bar.
const FILL = bar("BT R R R B R R R BT R R R BT T BT T");

// 8-bar phrase, repeated. The intro plays once at the start.
const PHRASE: Bar[] = [CHAL_A, CHAL_A, CHAL_B, CHAL_A, CHAL_A, CHAL_B, CHAL_A, FILL];

export class WeddingMusic {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private wet: GainNode | null = null;
  private bus: GainNode | null = null; // per-session output, so stop() silences queued hits
  private busWet: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private timer: number | undefined;
  private startAt = 0;
  private step = 0;
  private playing = false;

  private onVisibility = () => {
    if (!this.ctx || !this.playing) return;
    if (document.hidden) void this.ctx.suspend();
    else void this.ctx.resume();
  };

  get isPlaying() {
    return this.playing;
  }

  /** Must be called from a user gesture (tap/click). */
  start(volume = 0.5) {
    if (this.playing) return;
    if (!this.ctx) this.build();
    const ctx = this.ctx!;
    void ctx.resume();

    const now = ctx.currentTime;
    this.bus = ctx.createGain();
    this.bus.connect(this.master!);
    this.busWet = ctx.createGain();
    this.busWet.connect(this.wet!);

    this.startAt = now + 0.1;
    this.step = 0;

    this.master!.gain.cancelScheduledValues(now);
    this.master!.gain.setValueAtTime(0, now);
    this.master!.gain.linearRampToValueAtTime(volume, now + 1.2);

    this.playing = true;
    this.schedule();
    this.timer = window.setInterval(() => this.schedule(), TICK_MS);
    document.addEventListener("visibilitychange", this.onVisibility);
  }

  stop() {
    if (!this.playing || !this.ctx) return;
    this.playing = false;
    window.clearInterval(this.timer);
    document.removeEventListener("visibilitychange", this.onVisibility);

    const now = this.ctx.currentTime;
    const bus = this.bus;
    const busWet = this.busWet;
    bus?.gain.setTargetAtTime(0, now, 0.1);
    busWet?.gain.setTargetAtTime(0, now, 0.1);
    window.setTimeout(() => {
      bus?.disconnect();
      busWet?.disconnect();
    }, 1000);
  }

  dispose() {
    this.stop();
    const ctx = this.ctx;
    this.ctx = null;
    if (ctx) window.setTimeout(() => void ctx.close(), 1100);
  }

  /* ----------------------------- setup ----------------------------- */

  private build() {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    this.ctx = ctx;

    // Keeps the drum peaks even on phone speakers.
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 4;
    comp.attack.value = 0.004;
    comp.release.value = 0.15;
    comp.connect(ctx.destination);

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(comp);
    this.master = master;

    // Short courtyard-style room.
    const reverb = ctx.createConvolver();
    reverb.buffer = this.impulse(1.3);
    const wet = ctx.createGain();
    wet.gain.value = 0.22;
    wet.connect(reverb).connect(master);
    this.wet = wet;

    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }

  private impulse(seconds: number) {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    return buf;
  }

  /* --------------------------- scheduling -------------------------- */

  private stepTime(step: number) {
    return this.startAt + (step * 60) / BPM / 4;
  }

  private barFor(barIndex: number): Bar {
    if (barIndex === 0) return INTRO;
    return PHRASE[(barIndex - 1) % PHRASE.length];
  }

  private schedule() {
    const ctx = this.ctx;
    if (!ctx || !this.playing) return;
    const horizon = ctx.currentTime + LOOKAHEAD;

    while (this.stepTime(this.step) < horizon) {
      const barIndex = Math.floor(this.step / STEPS);
      const s = this.step % STEPS;
      const hits = this.barFor(barIndex)[s];
      // a few milliseconds of human looseness
      const t = this.stepTime(this.step) + (Math.random() - 0.5) * 0.008;
      const vel = 0.9 + Math.random() * 0.2;

      if (hits.includes("B")) this.dagga(t, vel);
      if (hits.includes("T")) this.tilli(t, 1.0 * vel);
      else if (hits.includes("t")) this.tilli(t, 0.62 * vel);
      if (hits.includes("R")) this.tilli(t, (0.3 + (s / STEPS) * 0.5) * vel); // roll builds up
      if (hits.includes("F")) {
        this.tilli(t - 0.025, 0.35 * vel);
        this.tilli(t, 0.85 * vel);
      }

      // kansar on every beat (accent on 1), jhanj on the off-beat eighths
      if (barIndex > 0 || s === 0 || s === 8) {
        if (s % 4 === 0) this.kansar(t, s === 0 ? 1 : 0.6);
      }
      if (barIndex > 0 && s % 4 === 2) this.jhanj(t, 0.75 * vel);

      this.step += 1;
    }
  }

  /* ----------------------------- voices ---------------------------- */

  private out(node: AudioNode, wet: number) {
    node.connect(this.bus!);
    if (wet > 0) {
      const send = this.ctx!.createGain();
      send.gain.value = wet;
      node.connect(send).connect(this.busWet!);
    }
  }

  /** Bass skin: a deep "dhum" that drops in pitch, plus an octave so phones can hear it. */
  private dagga(t: number, vel: number) {
    const ctx = this.ctx!;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.55 * vel, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);

    const low = ctx.createOscillator();
    low.type = "sine";
    low.frequency.setValueAtTime(110, t);
    low.frequency.exponentialRampToValueAtTime(52, t + 0.3);

    const body = ctx.createOscillator();
    body.type = "triangle";
    body.frequency.setValueAtTime(190, t);
    body.frequency.exponentialRampToValueAtTime(104, t + 0.25);
    const bodyLevel = ctx.createGain();
    bodyLevel.gain.value = 0.35;

    low.connect(g);
    body.connect(bodyLevel).connect(g);
    this.out(g, 0.25);
    low.start(t);
    body.start(t);
    low.stop(t + 0.5);
    body.stop(t + 0.5);

    // leather slap on the attack
    this.noiseHit(t, "lowpass", 900, 0.18 * vel, 0.03, 0);
  }

  /** Treble skin hit with the stick: a dry, high "tak". */
  private tilli(t: number, vel: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(430, t);
    o.frequency.exponentialRampToValueAtTime(350, t + 0.06);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22 * vel, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(g);
    this.out(g, 0.3);
    o.start(t);
    o.stop(t + 0.1);

    this.noiseHit(t, "bandpass", 2600, 0.32 * vel, 0.045, 0.3);
  }

  /** Kansar: a bell-metal plate, struck. Inharmonic partials give the metallic ring. */
  private kansar(t: number, vel: number) {
    const ctx = this.ctx!;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05 * vel, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 600;
    hp.connect(g);
    for (const f of [812, 1297, 1873, 2641]) {
      const o = ctx.createOscillator();
      o.type = "square";
      o.frequency.value = f;
      o.connect(hp);
      o.start(t);
      o.stop(t + 0.75);
    }
    this.out(g, 0.5);
  }

  /** Jhanj: small hand cymbals, a short bright "chik". */
  private jhanj(t: number, vel: number) {
    this.noiseHit(t, "highpass", 7000, 0.07 * vel, 0.1, 0.3);
  }

  private noiseHit(t: number, type: BiquadFilterType, freq: number, level: number, decay: number, wet: number) {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    if (type === "bandpass") f.Q.value = 1.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    src.connect(f).connect(g);
    this.out(g, wet);
    src.start(Math.max(t, 0), Math.random() * 1.5);
    src.stop(t + decay + 0.02);
  }
}
