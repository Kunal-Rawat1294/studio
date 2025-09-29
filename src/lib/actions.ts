
'use server';

import { generateConciseAnswer, GenerateConciseAnswerOutput } from '@/ai/flows/generate-concise-answer';
import { lowConfidenceFallback } from '@/ai/flows/low-confidence-fallback';

export type AiAnswer = {
  content: string;
  source: string | null;
  faqId: string | null;
  isFallback: boolean;
}

export async function getAiAnswer(question: string, language: string): Promise<AiAnswer> {
  try {
    const aiResponse: GenerateConciseAnswerOutput = await generateConciseAnswer({ question, language });

    if (aiResponse.answer === 'LOW_CONFIDENCE' || aiResponse.confidence < 0.4) {
      const fallbackResponse = await lowConfidenceFallback({ confidence: aiResponse.confidence });
      return {
        content: fallbackResponse.fallbackMessage,
        isFallback: fallbackResponse.showContactAdmin,
        source: null,
        faqId: null,
      };
    }

    return {
      content: aiResponse.answer,
      source: aiResponse.source,
      faqId: aiResponse.faqId,
      isFallback: false,
    };
  } catch (error) {
    console.error('Error getting AI answer:', error);
    return {
      content: "I'm having trouble connecting right now. Please try again in a moment.",
      source: null,
      faqId: null,
      isFallback: true,
    };
  }
}
