import { useEffect, useRef } from "react";
let ctx, noise;
function context() {
  if (!window.AudioContext) return;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
// Never replay a blocked opening rumble after the storm has passed.
export function distantThunder() {
  const c = context();
  if (!c) return;
  const buffer = c.createBuffer(1, Math.ceil(c.sampleRate * 4), c.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const source = c.createBufferSource(),
    filter = c.createBiquadFilter(),
    gain = c.createGain();
  source.buffer = buffer;
  filter.type = "lowpass";
  const start = c.currentTime + 2;
  filter.frequency.setValueAtTime(245, start);
  filter.frequency.exponentialRampToValueAtTime(92, start + 3.9);
  source.connect(filter).connect(gain).connect(c.destination);
  gain.gain.setValueAtTime(0, start);
  for (const [time, level] of [
    [0.32, 0.31],
    [0.77, 0.12],
    [1.13, 0.23],
    [2.3, 0.07],
    [3.9, 0],
  ])
    gain.gain.linearRampToValueAtTime(level, start + time);
  const deadline = setTimeout(() => {
    if (c.currentTime < start - 0.15) source.stop();
  }, 2000);
  source.onended = () => {
    clearTimeout(deadline);
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
  };
  source.start(start);
  return () => {
    clearTimeout(deadline);
    const now = c.currentTime;
    if (now < start) {
      source.stop();
      return;
    }
    if (now >= start + 4) return;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0, now, 0.045);
    source.stop(now + 0.2);
  };
}
export function puppySound(waking) {
  const c = context();
  if (!c) return;
  function note(start, hz, high, end, duration, volume) {
    const t = c.currentTime + start,
      osc = c.createOscillator(),
      gain = c.createGain();
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(high, t + duration * 0.4);
    osc.frequency.exponentialRampToValueAtTime(end, t + duration);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.00001, t + duration);
    osc.connect(gain).connect(c.destination);
    osc.start(t);
    osc.stop(t + duration);
  }
  if (waking) {
    note(0, 515, 935, 502, 0.31, 0.033);
    note(0.01, 1030, 1870, 1004, 0.26, 0.009);
  }
  const delay = waking ? 0.23 : 0;
  note(delay, 2310, 2310, 2310, 0.21, 0.009);
  note(delay + 0.06, 3120, 3120, 3120, 0.23, 0.006);
}
export function sound(silly) {
  const c = context();
  if (!c) return;
  const o = c.createOscillator(),
    g = c.createGain(),
    t = c.currentTime;
  o.type = silly ? "triangle" : "sine";
  o.frequency.setValueAtTime(silly ? 140 : 620, t);
  o.frequency.exponentialRampToValueAtTime(
    silly ? 740 : 350,
    t + (silly ? 0.19 : 0.07),
  );
  if (silly) o.frequency.exponentialRampToValueAtTime(80, t + 0.44);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.045, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + (silly ? 0.5 : 0.13));
  o.connect(g).connect(c.destination);
  o.start();
  o.stop(t + 0.51);
}
export function rainSound(on) {
  noise?.stop();
  noise = null;
  if (!on) return;
  const c = context();
  if (!c) return;
  const b = c.createBuffer(1, c.sampleRate * 4, c.sampleRate),
    a = b.getChannelData(0);
  for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * 0.055;
  noise = c.createBufferSource();
  noise.buffer = b;
  noise.loop = true;
  const f = c.createBiquadFilter();
  f.frequency.value = 1700;
  noise.connect(f).connect(c.destination);
  noise.start();
}
export function Sky({ rain, calm, burst }) {
  const ref = useRef(),
    last = useRef(0);
  useEffect(() => {
    const canvas = ref.current,
      c = canvas.getContext("2d");
    let w,
      h,
      frame,
      prev = 0,
      drops = [],
      sparks = [],
      stars = [],
      wipe = [];
    const rand = Math.random;
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      stars = Array.from({ length: 70 }, () => [
        rand() * w,
        rand() * h * 0.78,
        rand() * 6,
      ]);
      drops = Array.from({ length: Math.floor(w / 7) }, () => [
        rand() * w,
        rand() * h,
        0.35 + rand() * 1.5,
      ]);
    }
    resize();
    function move(e) {
      if (calm) return;
      document.documentElement.style.setProperty(
        "--mx",
        (e.clientX / w - 0.5) * -12 + "px",
      );
      document.documentElement.style.setProperty(
        "--my",
        (e.clientY / h - 0.5) * -7 + "px",
      );
      wipe.push([e.clientX, e.clientY, performance.now()]);
      wipe = wipe.slice(-24);
    }
    if (burst > last.current) {
      last.current = burst;
      for (let j = 0; j < 6; j++) {
        const x = (j % 2 ? 0.78 : 0.22) * w + (rand() - 0.5) * w * 0.28,
          y = h * (0.1 + rand() * 0.41);
        for (let k = 0; k < 65; k++) {
          const r = rand() * 3 + 1,
            a = k * 2.4;
          sparks.push([
            x,
            y,
            Math.cos(a) * r,
            Math.sin(a) * r,
            performance.now() + j * 460,
            j % 2 ? "#ffa9db" : "#ffe69e",
          ]);
        }
      }
    }
    function draw(t) {
      if (!calm) frame = requestAnimationFrame(draw);
      if (t - prev < 30 && !calm) return;
      prev = t;
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#fff5cd";
      for (const [x, y, a] of stars) {
        c.globalAlpha = 0.48 + 0.43 * Math.sin(t * 0.0015 + a);
        c.fillRect(x - 1, y - 1, 2, 2);
        if (a > 5.7) {
          c.fillRect(x - 0.5, y - 5, 1, 10);
          c.fillRect(x - 4, y - 0.5, 8, 1);
        }
      }
      if (rain) {
        c.strokeStyle = "#ead7ff";
        for (const d of drops) {
          const [x, y, s] = d;
          c.globalAlpha = s * 0.11;
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x - s, y + s * 5);
          c.stroke();
          d[1] += s * 1.65;
          if (d[1] > h * 0.8) d[1] = -12;
        }
        wipe = wipe.filter((q) => t - q[2] < 1200);
        c.globalCompositeOperation = "destination-out";
        for (const [x, y, time] of wipe) {
          c.globalAlpha = 1 - (t - time) / 1200;
          c.beginPath();
          c.arc(x, y, 52, 0, 7);
          c.fill();
        }
        c.globalCompositeOperation = "source-over";
      }
      for (const [x, y, v, u, start, color] of sparks) {
        const age = (t - start) / 18;
        if (age < 0 || age > 80) continue;
        c.globalAlpha = 1 - age / 80;
        c.fillStyle = color;
        c.fillRect(x + age * v, y + age * u + age * age * 0.014, 3, 3);
      }
      if (sparks.length && t - sparks[sparks.length - 1][4] > 1600) sparks = [];
    }
    draw(performance.now());
    function fit() {
      resize();
      if (calm) draw(performance.now());
    }
    window.addEventListener("resize", fit);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", fit);
      window.removeEventListener("pointermove", move);
    };
  }, [rain, calm, burst]);
  return <canvas className="weather" aria-hidden ref={ref} />;
}

export function paperSound() {
  const c = context();
  if (!c) return;
  const b = c.createBuffer(1, Math.floor(c.sampleRate * 0.39), c.sampleRate),
    a = b.getChannelData(0);
  for (let i = 0; i < a.length; i++)
    a[i] =
      (Math.random() - 0.5) * 0.07 * Math.sin((Math.PI * i) / a.length) ** 2;
  const s = c.createBufferSource(),
    filter = c.createBiquadFilter();
  s.buffer = b;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(4400, c.currentTime);
  filter.frequency.exponentialRampToValueAtTime(520, c.currentTime + 0.34);
  s.connect(filter).connect(c.destination);
  s.start();
}
