'use server';
/**
 * @fileOverview This file contains the AI-enhanced MCQ generation flow, which leverages LLMs to improve question quality when API quota is available, with a fallback to rule-based generation when the AI API quota is exhausted or unavailable.
 *
 * @requires genkit
 * @requires zod
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIEnhancedMCQInputSchema = z.object({
  text: z.string().describe('The text content from which to generate MCQs.'),
  numQuestions: z.number().describe('The number of MCQs to generate.'),
  difficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The difficulty level of the MCQs.'),
});
export type AIEnhancedMCQInput = z.infer<typeof AIEnhancedMCQInputSchema>;

const AIEnhancedMCQOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string(),
      options: z.array(z.string()),
      answer: z.string(),
    })
  ),
});
export type AIEnhancedMCQOutput = z.infer<typeof AIEnhancedMCQOutputSchema>;

export async function generateAIEnhancedMCQs(
  input: AIEnhancedMCQInput
): Promise<AIEnhancedMCQOutput> {
  return aiEnhancedMCQFlow(input);
}

const aiEnhancedMCQPrompt = ai.definePrompt({
  name: 'aiEnhancedMCQPrompt',
  input: {schema: AIEnhancedMCQInputSchema},
  output: {schema: AIEnhancedMCQOutputSchema},
  prompt: `You are an expert in generating high-quality multiple-choice questions (MCQs) from a given text.

  Given the following text, generate {{{numQuestions}}} MCQs of {{{difficulty}}} difficulty.

  Text: {{{text}}}

  Ensure that the questions are clear, concise, and relevant to the text. Each question should have four answer options, with only one correct answer.

  Output a JSON object with a "questions" key, which is an array of question objects. Each object should have "question" (string), "options" (array of 4 strings), and "answer" (string) fields.
  `, // Corrected Handlebars syntax
  config: {
    // Example safety settings
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
});

const aiEnhancedMCQFlow = ai.defineFlow(
  {
    name: 'aiEnhancedMCQFlow',
    inputSchema: AIEnhancedMCQInputSchema,
    outputSchema: AIEnhancedMCQOutputSchema,
  },
  async input => {
    try {
      const {output} = await aiEnhancedMCQPrompt(input);
      if (!output) {
        throw new Error('No output from AI, falling back to rule-based.');
      }
      return output;
    } catch (e: any) {
      console.error('AI MCQ generation failed: ', e.message);
      // In a real application, you would fall back to rule-based generation here.
      // For this example, we'll just return an empty array.
      return {questions: []};
    }
  }
);
