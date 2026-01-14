import { config } from 'dotenv';
config();

import '@/ai/flows/grade-handwritten-assignments.ts';
import '@/ai/flows/verify-curriculum-alignment.ts';
import '@/ai/flows/identify-at-risk-students.ts';