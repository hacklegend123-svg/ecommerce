'use server';
/**
 * @fileOverview An AI agent for generating job descriptions.
 *
 * - generateJobDescription - A function that generates a job description.
 * - JobDescriptionInput - The input type for the generateJobDescription function.
 * - JobDescriptionOutput - The return type for the generateJobDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobDescriptionInputSchema = z.object({
  jobTitle: z.string().describe('The title of the job.'),
  requiredSkills: z
    .string()
    .describe('A comma-separated list of required skills for the job.'),
  compensation: z.string().describe('The compensation for the job.'),
});
export type JobDescriptionInput = z.infer<typeof JobDescriptionInputSchema>;

const JobDescriptionOutputSchema = z.object({
  jobDescription: z.string().describe('The generated job description.'),
});
export type JobDescriptionOutput = z.infer<typeof JobDescriptionOutputSchema>;

export async function generateJobDescription(
  input: JobDescriptionInput
): Promise<JobDescriptionOutput> {
  return generateJobDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobDescriptionPrompt',
  input: {schema: JobDescriptionInputSchema},
  output: {schema: JobDescriptionOutputSchema},
  prompt: `You are an expert HR assistant specializing in writing job descriptions.

You will use the job title, required skills, and compensation to generate a detailed and engaging job description.

Job Title: {{{jobTitle}}}
Required Skills: {{{requiredSkills}}}
Compensation: {{{compensation}}}

Job Description:`,
});

const generateJobDescriptionFlow = ai.defineFlow(
  {
    name: 'generateJobDescriptionFlow',
    inputSchema: JobDescriptionInputSchema,
    outputSchema: JobDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
