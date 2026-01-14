import { gradeHandwrittenAssignment } from "@/ai/flows/grade-handwritten-assignments";
import { GradeAssignmentForm } from "@/components/grade-assignment-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { revalidatePath } from "next/cache";

export default function GradeAssignmentsPage() {
  async function handleGradeAssignment(formData: FormData) {
    "use server";

    const answerSheetFile = formData.get("answerSheet") as File;
    const markingScheme = formData.get("markingScheme") as string;
    
    if (!answerSheetFile || answerSheetFile.size === 0 || !markingScheme) {
      return { error: "Please provide both an answer sheet and a marking scheme." };
    }

    if (!answerSheetFile.type.startsWith("image/")) {
      return { error: "The uploaded file must be an image." };
    }

    const arrayBuffer = await answerSheetFile.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const dataUri = `data:${answerSheetFile.type};base64,${base64}`;

    try {
      const result = await gradeHandwrittenAssignment({
        answerSheetDataUri: dataUri,
        markingScheme: markingScheme,
      });

      revalidatePath("/teacher/grade-assignments");
      return { result };
    } catch (e: any) {
      return { error: e.message || "An unknown error occurred." };
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">OCR Marking Agent</h1>
        <p className="text-muted-foreground">
          Automatically grade handwritten assignments using AI.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Grading Task</CardTitle>
          <CardDescription>
            Upload a student's answer sheet image and provide the marking scheme.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GradeAssignmentForm handleGradeAssignment={handleGradeAssignment} />
        </CardContent>
      </Card>
    </div>
  );
}
