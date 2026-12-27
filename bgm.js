/* うさファーム：音楽（オリジナル曲。音源ファイルを使わず、その場で鳴らす） */
const BGM = (() => {
  const BEAT = 60 / 104 / 2; // 8分音符の長さ
  // 1文字ぶん＝8分音符。数字は音の高さ（60＝ド）、0は休み
  const A = [
    [76, 0, 79, 0, 81, 79, 76, 0], [72, 0, 76, 0, 69, 0, 0, 0], [69, 0, 72, 0, 77, 76, 72, 0], [74, 0, 0, 71, 74, 0, 0, 0],
    [76, 0, 79, 0, 84, 83, 79, 0], [83, 0, 79, 0, 76, 0, 0, 0], [81, 0, 79, 77, 76, 0, 77, 0], [74, 0, 71, 0, 72, 0, 0, 0]];
  const B = [
    [81, 0, 81, 84, 81, 0, 77, 0], [79, 0, 0, 0, 74, 0, 79, 0], [79, 0, 79, 83, 79, 0, 76, 0], [76, 0, 0, 0, 72, 0, 76, 0],
    [77, 0, 81, 0, 84, 0, 81, 0], [83, 0, 81, 0, 79, 0, 77, 0], [76, 0, 79, 0, 76, 0, 72, 0], [74, 0, 0, 0, 0, 0, 67, 0]];
  const CH = { C: [48, 60, 64, 67], Am: [45, 60, 64, 69], F: [41, 60, 65, 69], G: [43, 59, 62, 67], Em: [40, 59, 64, 67] };
  const cA = ['C', 'Am', 'F', 'G', 'C', 'Em', 'F', 'G/C'], cB = ['F', 'G', 'Em', 'Am', 'F', 'G', 'C', 'G'];
  const SONG = [[A, cA, 0], [A, cA, 1], [B, cB, 2], [A, cA, 1]], STEPS = SONG.length * 64;
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function tone(c, out, m, t, d, v, type, att = .006) {
    const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = hz(m);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(out); o.start(t); o.stop(t + d + .02);
  }
  const box = (c, out, m, t, v) => { tone(c, out, m, t, 1.1, v, 'sine'); tone(c, out, m + 12, t, .5, v * .32, 'sine'); tone(c, out, m + 24, t, .16, v * .14, 'sine'); };
  const flute = (c, out, m, t, v) => { tone(c, out, m, t, .62, v, 'triangle', .035); tone(c, out, m, t, .7, v * .5, 'sine', .05); };
  function step(c, out, n, t) {
    const [mel, chs, kind] = SONG[n / 64 | 0], bar = (n % 64) / 8 | 0, k = n % 8, m = mel[bar][k];
    let ch = chs[bar]; if (ch.includes('/')) ch = ch.split('/')[k < 4 ? 0 : 1]; const q = CH[ch];
    if (m) { if (kind === 2) flute(c, out, m, t, .15); else box(c, out, m, t, .2); if (kind === 1 && k % 4 === 0) flute(c, out, m - 12, t, .06); }
    if (k === 0) tone(c, out, q[0], t, .7, .2, 'triangle'); if (k === 4) tone(c, out, q[0] + (ch === 'C' || kind ? 7 : 12), t, .5, .13, 'triangle');
    if (k % 2 === 1 || (kind === 2 && k % 4 === 2)) tone(c, out, q[1 + (k >> 1) % 3], t, .28, .06, 'triangle'); if (k % 4 === 2) for (const x of q.slice(1)) tone(c, out, x, t, .24, .035, 'triangle');
  }
  let c, gain, lp, timer, n = 0, next = 0;
  const tick = () => { if (c.state !== 'running') return; if (next < c.currentTime) next = c.currentTime + .06; while (next < c.currentTime + .35) { step(c, lp, n, next); n = (n + 1) % STEPS; next += BEAT; } };
  return {
    VOL: .7, STEPS, BEAT, step, get on() { return !!timer; }, get pos() { return n; },
    start(ctx) { if (timer) return; if (!gain) { c = ctx; gain = c.createGain(); lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6000; lp.connect(gain).connect(c.destination); } gain.gain.cancelScheduledValues(0); gain.gain.setValueAtTime(.0001, c.currentTime); gain.gain.linearRampToValueAtTime(this.VOL, c.currentTime + .8); next = 0; timer = setInterval(tick, 90); tick(); },
    stop() { if (!timer) return; clearInterval(timer); timer = 0; gain.gain.cancelScheduledValues(0); gain.gain.setTargetAtTime(0, c.currentTime, .06); },
    rain(r) { if (lp) lp.frequency.setTargetAtTime(r ? 1100 : 6000, c.currentTime, .6); }, // 雨の間は音がこもる
  };
})();
