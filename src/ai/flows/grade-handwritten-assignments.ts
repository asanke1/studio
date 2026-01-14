'use server';

/**
 * @fileOverview An AI agent for automatically grading handwritten assignments.
 *
 * - gradeHandwrittenAssignment - A function that handles the grading process.
 * - GradeHandwrittenAssignmentInput - The input type for the gradeHandwrittenAssignment function.
 * - GradeHandwrittenAssignmentOutput - The return type for the gradeHandwrittenAssignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GradeHandwrittenAssignmentInputSchema = z.object({
  answerSheetDataUri: z
    .string()
    .describe(
      "A scanned image of a student's handwritten answer sheet, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  markingScheme: z.string().describe('The official marking scheme for the assignment.'),
});
export type GradeHandwrittenAssignmentInput = z.infer<typeof GradeHandwrittenAssignmentInputSchema>;

const GradeHandwrittenAssignmentOutputSchema = z.object({
  studentScore: z.number().describe('The final score for the student.'),
  feedback: z.string().describe('Feedback on the student performance.'),
});
export type GradeHandwrittenAssignmentOutput = z.infer<typeof GradeHandwrittenAssignmentOutputSchema>;

export async function gradeHandwrittenAssignment(
  input: GradeHandwrittenAssignmentInput
): Promise<GradeHandwrittenAssignmentOutput> {
  return gradeHandwrittenAssignmentFlow(input);
}

const gradeAssignmentPrompt = ai.definePrompt({
  name: 'gradeAssignmentPrompt',
  input: {schema: GradeHandwrittenAssignmentInputSchema},
  output: {schema: GradeHandwrittenAssignmentOutputSchema},
  prompt: `You are an expert grading assistant. You will use OCR to extract the text from a student's handwritten answer sheet, compare it to the marking scheme, and calculate the student's score.

  Marking Scheme: {{{markingScheme}}}
  Answer Sheet: {{media url=answerSheetDataUri}}
  `,
});

const gradeHandwrittenAssignmentFlow = ai.defineFlow(
  {
    name: 'gradeHandwrittenAssignmentFlow',
    inputSchema: GradeHandwrittenAssignmentInputSchema,
    outputSchema: GradeHandwrittenAssignmentOutputSchema,
  },
  async input => {
    const {output} = await gradeAssignmentPrompt(input);
    return output!;
  }
);
