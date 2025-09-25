'use server';
/**
 * @fileOverview AI-powered job title suggestion flow.
 *
 * - suggestJobTitles - A function that suggests job titles based on a job description.
 * - SuggestJobTitlesInput - The input type for the suggestJobTitles function.
 * - SuggestJobTitlesOutput - The return type for the suggestJobTitles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestJobTitlesInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('A short description of the job role.'),
});
export type SuggestJobTitlesInput = z.infer<typeof SuggestJobTitlesInputSchema>;

const SuggestJobTitlesOutputSchema = z.object({
  suggestedTitles: z
    .array(z.string())
    .describe('An array of suggested job titles.'),
});
export type SuggestJobTitlesOutput = z.infer<typeof SuggestJobTitlesOutputSchema>;

export async function suggestJobTitles(input: SuggestJobTitlesInput): Promise<SuggestJobTitlesOutput> {
  return suggestJobTitlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestJobTitlesPrompt',
  input: {schema: SuggestJobTitlesInputSchema},
  output: {schema: SuggestJobTitlesOutputSchema},
  prompt: `You are a job title suggestion tool. Given a job description, suggest 5 relevant job titles.

Job Description: {{{jobDescription}}}

Respond with a JSON array of strings.`,
});

const suggestJobTitlesFlow = ai.defineFlow(
  {
    name: 'suggestJobTitlesFlow',
    inputSchema: SuggestJobTitlesInputSchema,
    outputSchema: SuggestJobTitlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
