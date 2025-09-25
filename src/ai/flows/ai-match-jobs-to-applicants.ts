'use server';
/**
 * @fileOverview An AI agent that matches job postings to applicant profiles.
 *
 * - matchJobsToApplicants - A function that matches job postings to applicant profiles.
 * - MatchJobsToApplicantsInput - The input type for the matchJobsToApplicants function.
 * - MatchJobsToApplicantsOutput - The return type for the matchJobsToApplicants function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchJobsToApplicantsInputSchema = z.object({
  jobPostings: z.array(
    z.object({
      title: z.string().describe('The title of the job posting.'),
      description: z.string().describe('The full description of the job posting.'),
      requirements: z.string().describe('The requirements for the job posting.'),
    })
  ).describe('A list of job postings to match against.'),
  applicantProfiles: z.array(
    z.object({
      name: z.string().describe('The name of the applicant.'),
      skills: z.array(z.string()).describe('A list of skills the applicant possesses.'),
      experience: z.string().describe('A summary of the applicant\'s work experience.'),
    })
  ).describe('A list of applicant profiles to match to job postings.'),
});
export type MatchJobsToApplicantsInput = z.infer<typeof MatchJobsToApplicantsInputSchema>;

const MatchJobsToApplicantsOutputSchema = z.array(
  z.object({
    jobTitle: z.string().describe('The title of the job posting.'),
    applicantName: z.string().describe('The name of the applicant.'),
    matchScore: z.number().describe('A score indicating how well the job posting matches the applicant profile (0-1).'),
    justification: z.string().describe('Why this job was matched to this applicant.'),
  })
);
export type MatchJobsToApplicantsOutput = z.infer<typeof MatchJobsToApplicantsOutputSchema>;

export async function matchJobsToApplicants(input: MatchJobsToApplicantsInput): Promise<MatchJobsToApplicantsOutput> {
  return matchJobsToApplicantsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchJobsToApplicantsPrompt',
  input: {schema: MatchJobsToApplicantsInputSchema},
  output: {schema: MatchJobsToApplicantsOutputSchema},
  prompt: `You are an expert job matching assistant. You will receive a list of job postings and a list of applicant profiles. Your goal is to match the most suitable applicants to each job posting and explain your reasoning.

For each job posting and applicant profile pair, you will generate a match score between 0 and 1 (inclusive), and provide a short justification for the score.

Job Postings:
{{#each jobPostings}}
  Title: {{{this.title}}}
  Description: {{{this.description}}}
  Requirements: {{{this.requirements}}}
{{/each}}

Applicant Profiles:
{{#each applicantProfiles}}
  Name: {{{this.name}}}
  Skills: {{#each this.skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Experience: {{{this.experience}}}
{{/each}}`,
});

const matchJobsToApplicantsFlow = ai.defineFlow(
  {
    name: 'matchJobsToApplicantsFlow',
    inputSchema: MatchJobsToApplicantsInputSchema,
    outputSchema: MatchJobsToApplicantsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
