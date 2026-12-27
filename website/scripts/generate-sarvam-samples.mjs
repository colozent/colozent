#!/usr/bin/env node
/**
 * Generate the free voice-demo samples with Sarvam AI TTS (Bulbul).
 *
 * Usage:
 *   SARVAM_API_KEY=your-key npm run samples:generate
 *   SARVAM_API_KEY=your-key npm run samples:generate -- --only=hi-IN,ta-IN
 *
 * Env:
 *   SARVAM_API_KEY   required — your Sarvam subscription key (never commit it)
 *   SARVAM_MODEL     optional — default "bulbul:v3"
 *
 * Writes mp3 files to public/audio/demo/:
 *   <industry>-<lang>.mp3   business script per industry + language
 *   greeting-<lang>.mp3     fallback greeting per language
 *
 * If a 400 error mentions invalid speakers, adjust the SPEAKERS map below —
 * the API response lists the valid speaker names for the chosen model.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import manifest from "../content/voice-demo.json" with { type: "json" };

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(HERE, "..", "public", "audio", "demo");

/** Reads SARVAM_API_KEY from website/.env (or repo-root .env) if not already
 *  exported in the shell. The file is gitignored — the key never commits. */
async function loadEnvFile() {
  if (process.env.SARVAM_API_KEY) {
    return;
  }
  const candidates = [
    path.join(HERE, "..", ".env"),
    path.join(HERE, "..", "..", ".env"),
  ];
  for (const file of candidates) {
    let text;
    try {
      text = await readFile(file, "utf8");
    } catch {
      continue;
    }
    for (const line of text.split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!match) {
        continue;
      }
      let value = match[2];
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!(match[1] in process.env)) {
        process.env[match[1]] = value;
      }
    }
    console.log(`Loaded environment from ${file}`);
    return;
  }
}

await loadEnvFile();

const API_KEY = process.env.SARVAM_API_KEY;
const MODEL = process.env.SARVAM_MODEL || "bulbul:v3";

/** v3 speakers per language — edit if the API reports a mismatch. */
const SPEAKERS = {
  "bn-IN": "mandira",
  "en-IN": "shubh",
  "gu-IN": "ravikumar",
  "hi-IN": "meera",
  "kn-IN": "kalyani",
  "mr-IN": "aarohi",
  "ta-IN": "inaiya",
  "te-IN": "chandrakala",
};

const only = process.argv
  .find((arg) => arg.startsWith("--only="))
  ?.slice("--only=".length)
  .split(",")
  .map((code) => code.trim());

if (!API_KEY) {
  console.error("Missing SARVAM_API_KEY. Example:");
  console.error("  SARVAM_API_KEY=your-key npm run samples:generate");
  process.exit(1);
}

async function synthesize(text, languageCode, speaker) {
  const response = await fetch("https://api.sarvam.ai/text-to-speech", {
    body: JSON.stringify({
      model: MODEL,
      output_audio_codec: "mp3",
      speaker,
      speech_sample_rate: 24000,
      target_language_code: languageCode,
      text,
    }),
    headers: {
      "api-subscription-key": API_KEY,
      "content-type": "application/json",
    },
    method: "POST",
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`HTTP ${response.status}: ${body}`);
  }
  const payload = await response.json();
  const base64 = (payload.audios || []).join("");
  if (!base64) {
    throw new Error("Empty audio response");
  }
  return Buffer.from(base64, "base64");
}

const jobs = [];
for (const language of manifest.languages) {
  if (only && !only.includes(language.code)) {
    continue;
  }
  for (const industry of manifest.industries) {
    jobs.push({
      file: `${industry.id}-${language.code}.mp3`,
      language: language.code,
      text: manifest.scripts[industry.id][language.code],
    });
  }
  jobs.push({
    file: `greeting-${language.code}.mp3`,
    language: language.code,
    text: manifest.greetings[language.code],
  });
}

await mkdir(OUT_DIR, { recursive: true });

let done = 0;
let failed = 0;
for (const job of jobs) {
  const speaker = SPEAKERS[job.language];
  try {
    const audio = await synthesize(job.text, job.language, speaker);
    await writeFile(path.join(OUT_DIR, job.file), audio);
    done += 1;
    console.log(`✓ ${job.file}`);
  } catch (error) {
    failed += 1;
    console.error(`✗ ${job.file} — ${error.message}`);
  }
  // stay gentle on rate limits
  await new Promise((resolve) => setTimeout(resolve, 350));
}

console.log(`\nDone: ${done} files written, ${failed} failed → ${OUT_DIR}`);
