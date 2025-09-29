
// src/ai/flows/generate-concise-answer.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating concise answers to student questions based on an FAQ database.
 *
 * The flow takes a question and language as input and returns a short, accurate FAQ-style answer with a source tag.
 *
 * @exports generateConciseAnswer - The main function to generate a concise answer.
 * @exports GenerateConciseAnswerInput - The input type for the generateConciseAnswer function.
 * @exports GenerateConciseAnswerOutput - The output type for the generateConciseAnswer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateConciseAnswerInputSchema = z.object({
  question: z.string().describe('The student\u2019s question.'),
  language: z.string().describe('The language of the question (e.g., en, hi).'),
});
export type GenerateConciseAnswerInput = z.infer<typeof GenerateConciseAnswerInputSchema>;

const GenerateConciseAnswerOutputSchema = z.object({
  answer: z.string().describe('A short, accurate FAQ-style answer.'),
  faqId: z.string().nullable().describe('The ID of the FAQ entry used to generate the answer.'),
  confidence: z.number().min(0).max(1).describe('The confidence score of the answer.'),
  source: z.string().describe('A source label referencing the FAQ id or title.'),
});
export type GenerateConciseAnswerOutput = z.infer<typeof GenerateConciseAnswerOutputSchema>;

export async function generateConciseAnswer(input: GenerateConciseAnswerInput): Promise<GenerateConciseAnswerOutput> {
  return generateConciseAnswerFlow(input);
}

const faqRetrievalTool = ai.defineTool({
  name: 'retrieveFAQ',
  description: 'Retrieves relevant FAQ entries based on the user question and language.',
  inputSchema: z.object({
    question: z.string().describe('The user\u2019s question.'),
    language: z.string().describe('The language of the question.'),
  }),
  outputSchema: z.object({
    faqId: z.string().nullable().describe('The ID of the FAQ entry used to generate the answer.'),
    answer: z.string().describe('The content of the FAQ entry'),
    confidence: z.number().min(0).max(1).describe('The confidence score of the retrieved FAQ entry.'),
    source: z.string().describe('The source of the FAQ entry'),
  }),
}, async (input) => {
    // TODO: Implement FAQ retrieval logic here using Postgres full text search or vector search
    // This is a placeholder implementation that always returns a low confidence score.
    return {
      faqId: null,
      answer: 'LOW_CONFIDENCE',
      confidence: 0.3,
      source: 'N/A',
    };
  });

const generateConciseAnswerPrompt = ai.definePrompt({
  name: 'generateConciseAnswerPrompt',
  tools: [faqRetrievalTool],
  input: {schema: GenerateConciseAnswerInputSchema},
  output: {schema: GenerateConciseAnswerOutputSchema},
  prompt: `Return a clear, concise FAQ-style answer (max 3 sentences) in the user-selected language. Include a source label referencing the FAQ id or title.

  Here's the question: {{{question}}}

  {{#tool_use}}
  {{#tool_use.retrieveFAQ}}
    {{#if tool_use.retrieveFAQ.answer}}
      Use the following FAQ entry to answer the question: {{{tool_use.retrieveFAQ.answer}}}. The confidence score is: {{{tool_use.retrieveFAQ.confidence}}}. The FAQ ID is: {{{tool_use.retrieveFAQ.faqId}}}. The source is: {{{tool_use.retrieveFAQ.source}}}.
    {{else}}
      No matching FAQ entry found.
    {{/if}}
  {{/tool_use.retrieveFAQ}}
  {{/tool_use}}

  If the system is less than 40 percent confident, return confidence and respond with 'LOW_CONFIDENCE' so UI shows the human-contact option. Do not include external links except the FAQ source internal id.`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const generateConciseAnswerFlow = ai.defineFlow(
  {
    name: 'generateConciseAnswerFlow',
    inputSchema: GenerateConciseAnswerInputSchema,
    outputSchema: GenerateConciseAnswerOutputSchema,
  },
  async input => {
    const {output} = await generateConciseAnswerPrompt(input);
    return output!;
  }
);
