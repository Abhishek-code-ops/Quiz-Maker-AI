'use server';
/**
 * @fileOverview Rule-based MCQ generation flow.
 *
 * - generateRuleBasedMcq - A function that generates MCQs based on rules.
 * - GenerateRuleBasedMcqInput - The input type for the generateRuleBasedMcq function.
 * - GenerateRuleBasedMcqOutput - The return type for the generateRuleBasedMcq function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRuleBasedMcqInputSchema = z.object({
  text: z.string().describe('The text to generate MCQs from.'),
});
export type GenerateRuleBasedMcqInput = z.infer<typeof GenerateRuleBasedMcqInputSchema>;

const GenerateRuleBasedMcqOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string(),
      options: z.array(z.string()),
      answer: z.string(),
    })
  ),
});
export type GenerateRuleBasedMcqOutput = z.infer<typeof GenerateRuleBasedMcqOutputSchema>;

export async function generateRuleBasedMcq(input: GenerateRuleBasedMcqInput): Promise<GenerateRuleBasedMcqOutput> {
  return generateRuleBasedMcqFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ruleBasedMcqPrompt',
  input: {schema: GenerateRuleBasedMcqInputSchema},
  output: {schema: GenerateRuleBasedMcqOutputSchema},
  prompt: `You are an expert in generating MCQs from text. You will be provided with a text and you will generate MCQs based on the following rules:

  1. Identify definitions in the text. Definitions are sentences that define a term or concept. They often contain phrases like "is defined as", "is", "are", or "refers to".
  2. Convert the definitions into questions. For example, if the definition is "The capital of France is Paris", the question should be "What is the capital of France?".
  3. Generate distractors (incorrect options) for each question. The distractors should be similar to the correct answer and should be related to the same topic.
  4. If no definitions are found, extract top keywords from the text using TF-IDF.
  5. Create fill-in-the-blank questions from the keywords. For example, if the keyword is "photosynthesis", the question should be "__________ is the process by which plants convert light energy into chemical energy."
  6. Randomize the options for each question.

  The output should be a JSON array of questions. Each question should have the following fields:

  - question: The question text.
  - options: An array of options (including the correct answer).
  - answer: The correct answer.

  Here is the text:
  {{{text}}}

  Make sure the questions are not repeated.
  `,
});

const generateRuleBasedMcqFlow = ai.defineFlow(
  {
    name: 'generateRuleBasedMcqFlow',
    inputSchema: GenerateRuleBasedMcqInputSchema,
    outputSchema: GenerateRuleBasedMcqOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
