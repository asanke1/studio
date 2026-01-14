import { verifyCurriculumAlignment, type VerifyCurriculumAlignmentInput } from "@/ai/flows/verify-curriculum-alignment";
import { VerifyCurriculumForm } from "@/components/verify-curriculum-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { revalidatePath } from "next/cache";

export default function VerifyCurriculumPage() {
  async function handleVerify(data: VerifyCurriculumAlignmentInput) {
    "use server";
    try {
      const result = await verifyCurriculumAlignment(data);
      revalidatePath("/teacher/verify-curriculum");
      return { result };
    } catch (e: any) {
      return { error: e.message || "An unknown error occurred." };
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Syllabus & Verification Agent</h1>
        <p className="text-muted-foreground">
          Ensure curriculum alignment and assess student comprehension.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Verification Task</CardTitle>
          <CardDescription>
            Enter your lesson notes and syllabus details to check alignment and generate a student Q&A.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VerifyCurriculumForm handleVerify={handleVerify} />
        </CardContent>
      </Card>
    </div>
  );
}
