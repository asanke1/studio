'use server';

/**
 * @fileOverview An AI agent to identify at-risk students based on health and attendance data.
 *
 * - identifyAtRiskStudents - A function that triggers the at-risk student identification process.
 * - IdentifyAtRiskStudentsInput - The input type for the identifyAtRiskStudents function.
 * - IdentifyAtRiskStudentsOutput - The return type for the identifyAtRiskStudents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyAtRiskStudentsInputSchema = z.object({
  studentId: z.string().describe('The unique identifier for the student.'),
  healthData: z.string().describe('The health data of the student.'),
  attendanceData: z.string().describe('The attendance data of the student.'),
});
export type IdentifyAtRiskStudentsInput = z.infer<typeof IdentifyAtRiskStudentsInputSchema>;

const IdentifyAtRiskStudentsOutputSchema = z.object({
  isAtRisk: z.boolean().describe('Whether the student is identified as at-risk.'),
  riskFactors: z.string().describe('The factors contributing to the student being at-risk.'),
  interventionRecommendations: z.string().describe('Recommended interventions for the at-risk student.'),
});
export type IdentifyAtRiskStudentsOutput = z.infer<typeof IdentifyAtRiskStudentsOutputSchema>;

export async function identifyAtRiskStudents(input: IdentifyAtRiskStudentsInput): Promise<IdentifyAtRiskStudentsOutput> {
  return identifyAtRiskStudentsFlow(input);
}

const identifyAtRiskStudentsPrompt = ai.definePrompt({
  name: 'identifyAtRiskStudentsPrompt',
  input: {schema: IdentifyAtRiskStudentsInputSchema},
  output: {schema: IdentifyAtRiskStudentsOutputSchema},
  prompt: `You are a school counselor tasked with identifying at-risk students.

Analyze the provided health and attendance data to determine if the student is at-risk.

Health Data: {{{healthData}}}
Attendance Data: {{{attendanceData}}}

Based on your analysis, determine the risk factors and recommend appropriate interventions.

Consider factors such as significant drops in attendance, concerning health indicators, and any correlations between the two.

Return the results in the following JSON format:
{
  "isAtRisk": boolean,
  "riskFactors": string,
  "interventionRecommendations": string
}`,
});

const identifyAtRiskStudentsFlow = ai.defineFlow(
  {
    name: 'identifyAtRiskStudentsFlow',
    inputSchema: IdentifyAtRiskStudentsInputSchema,
    outputSchema: IdentifyAtRiskStudentsOutputSchema,
  },
  async input => {
    const {output} = await identifyAtRiskStudentsPrompt(input);
    return output!;
  }
);
