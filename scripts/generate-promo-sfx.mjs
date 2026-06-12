import fs from "node:fs";
import path from "node:path";

const sampleRate = 48000;
const duration = 20;
const totalSamples = sampleRate * duration;
const output = new Float32Array(totalSamples);
const sfxGain = 1.75;
const cues = [
  { at: 0.55, type: "softBloom", level: 0.18, duration: 1.25 },
  { at: 2.75, type: "softLift", level: 0.18, duration: 0.92 },
  { at: 3.45, type: "cardGlow", level: 0.16, duration: 0.82 },
  { at: 7.15, type: "softLift", level: 0.15, duration: 0.72 },
  { at: 11.45, type: "curveRise", level: 0.12, duration: 1.2 },
  { at: 15.25, type: "softBloom", level: 0.13, duration: 0.95 },
  { at: 18.25, type: "softResolve", level: 0.17, duration: 1.45 }
];

function envelope(position, duration, attack, release, hold = 0.08) {
  if (position < 0 || position > duration) return 0;
  if (position < attack) return position / attack;
  const releaseStart = Math.max(attack, duration - release - hold);
  if (position < releaseStart) return 1;
  return Math.max(0, 1 - ((position - releaseStart) / Math.max(release, 0.001)));
}

function addTone(start, frequency, durationSeconds, level, filter = 0.9) {
  const startSample = Math.max(0, Math.floor(start * sampleRate));
  const endSample = Math.min(totalSamples, Math.ceil((start + durationSeconds) * sampleRate));
  let previous = 0;
  for (let sample = startSample; sample < endSample; sample += 1) {
    const t = (sample - startSample) / sampleRate;
    const env = envelope(t, durationSeconds, Math.min(0.12, durationSeconds * 0.35), Math.max(0.24, durationSeconds * 0.66));
    const raw = Math.sin(2 * Math.PI * frequency * t);
    previous += (raw - previous) * filter;
    output[sample] += previous * env * level * sfxGain;
  }
}

function addNoise(start, durationSeconds, level) {
  const startSample = Math.max(0, Math.floor(start * sampleRate));
  const endSample = Math.min(totalSamples, Math.ceil((start + durationSeconds) * sampleRate));
  let previous = 0;
  let seed = 1234567 + Math.floor(start * 1000);
  for (let sample = startSample; sample < endSample; sample += 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const raw = ((seed / 0xffffffff) * 2) - 1;
    previous += (raw - previous) * 0.04;
    const t = (sample - startSample) / sampleRate;
    const env = envelope(t, durationSeconds, Math.min(0.08, durationSeconds * 0.3), Math.max(0.22, durationSeconds * 0.8));
    output[sample] += previous * env * level * sfxGain;
  }
}

function renderCue(cue) {
  const now = cue.at + 0.02;
  if (cue.type === "softBloom") {
    [261.63, 329.63, 392].forEach((note, index) => {
      addTone(now + index * 0.04, note, cue.duration, cue.level * (0.2 - index * 0.025), 0.08);
    });
    addNoise(now, cue.duration * 0.72, cue.level * 0.035);
  }
  if (cue.type === "softLift") {
    [196, 261.63, 329.63].forEach((note, index) => {
      addTone(now + index * 0.065, note, cue.duration * 0.82, cue.level * (0.24 - index * 0.032), 0.07);
    });
  }
  if (cue.type === "cardGlow") {
    [293.66, 349.23].forEach((note, index) => {
      addTone(now + index * 0.09, note, cue.duration, cue.level * (0.25 - index * 0.035), 0.07);
    });
  }
  if (cue.type === "curveRise") {
    const startSample = Math.floor(now * sampleRate);
    const durationSamples = Math.floor(cue.duration * sampleRate);
    let previous = 0;
    for (let index = 0; index < durationSamples && startSample + index < totalSamples; index += 1) {
      const t = index / sampleRate;
      const ratio = t / cue.duration;
      const freq = 246.94 * Math.pow(523.25 / 246.94, ratio);
      const raw = Math.sin(2 * Math.PI * freq * t);
      previous += (raw - previous) * 0.06;
      output[startSample + index] += previous * envelope(t, cue.duration, 0.18, 0.46, cue.duration * 0.42) * cue.level * 0.36 * sfxGain;
    }
  }
  if (cue.type === "softResolve") {
    [261.63, 329.63, 392, 523.25].forEach((note, index) => {
      addTone(now + index * 0.035, note, cue.duration, cue.level * 0.16, 0.08);
    });
    addNoise(now + 0.1, cue.duration * 0.46, cue.level * 0.026);
  }
}

for (const cue of cues) renderCue(cue);

const dataBytes = output.length * 2;
const buffer = Buffer.alloc(44 + dataBytes);
buffer.write("RIFF", 0);
buffer.writeUInt32LE(36 + dataBytes, 4);
buffer.write("WAVE", 8);
buffer.write("fmt ", 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(1, 22);
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * 2, 28);
buffer.writeUInt16LE(2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write("data", 36);
buffer.writeUInt32LE(dataBytes, 40);

for (let index = 0; index < output.length; index += 1) {
  const sample = Math.max(-1, Math.min(1, output[index]));
  buffer.writeInt16LE(Math.round(sample * 32767), 44 + index * 2);
}

const outDir = path.join(process.cwd(), "promo", "export");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "wordpal-sfx.wav"), buffer);
console.log(`Wrote ${path.join(outDir, "wordpal-sfx.wav")}`);
