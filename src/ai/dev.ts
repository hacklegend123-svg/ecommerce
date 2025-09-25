import { config } from 'dotenv';
config();

import '@/ai/flows/ai-summarize-applications.ts';
import '@/ai/flows/ai-suggested-job-titles.ts';
import '@/ai/flows/ai-match-jobs-to-applicants.ts';
import '@/ai/flows/ai-job-description-generator.ts';