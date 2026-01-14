'use server';

/**
 * @fileOverview A flow to verify curriculum alignment and assess student comprehension.
 *
 * - verifyCurriculumAlignment - A function that handles the curriculum alignment verification and Q&A session process.
 * - VerifyCurriculumAlignmentInput - The input type for the verifyCurriculumAlignment function.
 * - VerifyCurriculumAlignmentOutput - The return type for the verifyCurriculumAlignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyCurriculumAlignmentInputSchema = z.object({
  lessonNotes: z.string().describe('The lesson notes to be verified.'),
  syllabusLink: z.string().describe('The syllabus topic code to link the lesson notes to (e.g., \'SCI-8-01.2\').'),
  studentPreferredLanguage: z.enum(['Sinhala', 'Tamil']).describe('The preferred language of the student for the Q&A session.'),
  classSize: z.number().int().positive().describe('The number of students in the class.'),
});
export type VerifyCurriculumAlignmentInput = z.infer<typeof VerifyCurriculumAlignmentInputSchema>;

const VerifyCurriculumAlignmentOutputSchema = z.object({
  alignmentReport: z.string().describe('A report on the alignment of the lesson notes with the syllabus.'),
  qaSession: z.string().describe('The generated Q&A session for students.'),
  masteryLevel: z.number().describe('The class-wide mastery level determined from student responses.'),
  incompleteFlag: z.boolean().describe('A flag indicating if the syllabus section is incomplete and requires reteaching.'),
});
export type VerifyCurriculumAlignmentOutput = z.infer<typeof VerifyCurriculumAlignmentOutputSchema>;

export async function verifyCurriculumAlignment(input: VerifyCurriculumAlignmentInput): Promise<VerifyCurriculumAlignmentOutput> {
  return verifyCurriculumAlignmentFlow(input);
}

const curriculumAlignmentPrompt = ai.definePrompt({
  name: 'curriculumAlignmentPrompt',
  input: {
    schema: VerifyCurriculumAlignmentInputSchema,
  },
  output: {
    schema: VerifyCurriculumAlignmentOutputSchema,
  },
  prompt: `You are an expert curriculum alignment specialist for Sri Lankan schools.

You will receive lesson notes and a syllabus link. You will analyze the lesson notes to check for alignment with the official NIE standards in the Syllabus_Master.

After the class is marked as complete, you will generate a \"Quick Check\" Q&A session suitable for delivery to students via a mobile app, delivered in their preferred language (Sinhala or Tamil), to assess comprehension.

You will analyze student responses from the Q&A to determine a class-wide mastery level. If less than 60% of students demonstrate mastery in the Q&A session, you will flag the syllabus section as \"Incomplete/Requires Reteach\".

Lesson Notes: {{{lessonNotes}}}
Syllabus Link: {{{syllabusLink}}}
Student Preferred Language: {{{studentPreferredLanguage}}}
Class Size: {{{classSize}}}

Output:
Alignment Report: (A detailed report on the alignment of the lesson notes with the syllabus)
Q&A Session: (A \"Quick Check\" Q&A session for students in their preferred language)
Mastery Level: (The class-wide mastery level as a percentage)
Incomplete Flag: (True if the syllabus section is incomplete and requires reteaching, false otherwise)
`,
});

const verifyCurriculumAlignmentFlow = ai.defineFlow(
  {
    name: 'verifyCurriculumAlignmentFlow',
    inputSchema: VerifyCurriculumAlignmentInputSchema,
    outputSchema: VerifyCurriculumAlignmentOutputSchema,
  },
  async input => {
    const {output} = await curriculumAlignmentPrompt(input);
    return output!;
  }
);
