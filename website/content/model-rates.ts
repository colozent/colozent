export interface VoiceModel {
  id: string;
  name: string;
  vendor: string;
  /** indicative cost in INR per minute */
  rate: number;
}

export const sttModels: VoiceModel[] = [
  { id: "sarvam-asr", name: "Sarvam ASR", rate: 0.5, vendor: "Sarvam" },
  { id: "whisper", name: "Whisper", rate: 0.35, vendor: "OpenAI" },
  { id: "groq-whisper", name: "Whisper (Groq)", rate: 0.3, vendor: "Groq" },
  { id: "google-stt", name: "Cloud STT", rate: 1.2, vendor: "Google" },
  { id: "azure-stt", name: "Azure Speech", rate: 0.9, vendor: "Microsoft" },
];

export const llmModels: VoiceModel[] = [
  { id: "sarvam-m", name: "Sarvam-M", rate: 0.45, vendor: "Sarvam" },
  { id: "gemini-flash", name: "Gemini 2.0 Flash", rate: 0.6, vendor: "Google" },
  { id: "gpt-4o-mini", name: "GPT-4o mini", rate: 0.9, vendor: "OpenAI" },
  { id: "llama-groq", name: "Llama 3.3 70B", rate: 0.8, vendor: "Groq" },
  { id: "claude-haiku", name: "Claude 3.5 Haiku", rate: 1.1, vendor: "Anthropic" },
];

export const ttsModels: VoiceModel[] = [
  { id: "sarvam-bulbul", name: "Bulbul", rate: 0.9, vendor: "Sarvam" },
  { id: "gemini-tts", name: "Gemini TTS", rate: 1.1, vendor: "Google" },
  { id: "openai-tts", name: "GPT-4o mini TTS", rate: 1.3, vendor: "OpenAI" },
  { id: "azure-tts", name: "Azure Neural", rate: 1.4, vendor: "Microsoft" },
  { id: "eleven-flash", name: "Flash v2.5", rate: 2.2, vendor: "ElevenLabs" },
];

/** comparison benchmarks — indicative market estimates (INR) */
export const HUMAN_SEAT_MONTH = 32000;
export const HUMAN_SEAT_MINUTES = 9000;
export const BPO_PER_MINUTE = 9;
