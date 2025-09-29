'use server';

/**
 * @fileOverview Handles the low confidence fallback scenario when the AI model's confidence is below a defined threshold.
 *
 * - lowConfidenceFallback - A function that determines the appropriate fallback action based on the AI confidence score.
 * - LowConfidenceFallbackInput - The input type for the lowConfidenceFallback function.
 * - LowConfidenceFallbackOutput - The return type for the lowConfidenceFallback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LowConfidenceFallbackInputSchema = z.object({
  confidence: z
    .number()
    .describe('The confidence score of the AI-retrieved answer (0.0 - 1.0).'),
  contactAdminMessage: z
    .string()
    .optional()
    .describe(
      'A customizable message to display when the confidence is low, prompting the user to contact the admin.'
    ),
});
export type LowConfidenceFallbackInput = z.infer<
  typeof LowConfidenceFallbackInputSchema
>;

const LowConfidenceFallbackOutputSchema = z.object({
  fallbackMessage: z.string().describe('The message to display to the user as a fallback.'),
  showContactAdmin: z
    .boolean()
    .describe(
      'Whether to show the contact admin option to the user based on the confidence level.'
    ),
});
export type LowConfidenceFallbackOutput = z.infer<
  typeof LowConfidenceFallbackOutputSchema
>;

export async function lowConfidenceFallback(
  input: LowConfidenceFallbackInput
): Promise<LowConfidenceFallbackOutput> {
  return lowConfidenceFallbackFlow(input);
}

const lowConfidenceFallbackPrompt = ai.definePrompt({
  name: 'lowConfidenceFallbackPrompt',
  input: {schema: LowConfidenceFallbackInputSchema},
  output: {schema: LowConfidenceFallbackOutputSchema},
  prompt: `Confidence: {{{confidence}}}

You are part of the user interface, and your job is to render the correct output based on the AI's confidence level. If the confidence is below 0.4, then return a fallbackMessage of 'We could not find a reliable answer. Request human help.', and showContactAdmin should be true. Otherwise, showContactAdmin should be false, and return an empty string for fallbackMessage.
`,
});

const lowConfidenceFallbackFlow = ai.defineFlow(
  {
    name: 'lowConfidenceFallbackFlow',
    inputSchema: LowConfidenceFallbackInputSchema,
    outputSchema: LowConfidenceFallbackOutputSchema,
  },
  async input => {
    const {output} = await lowConfidenceFallbackPrompt(input);
    return output!;
  }
);
