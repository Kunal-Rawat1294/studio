import { config } from 'dotenv';
config();

import '@/ai/flows/low-confidence-fallback.ts';
import '@/ai/flows/generate-concise-answer.ts';