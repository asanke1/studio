import { identifyAtRiskStudents, type IdentifyAtRiskStudentsInput } from "@/ai/flows/identify-at-risk-students";
import { AtRiskStudentForm } from "@/components/at-risk-student-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { revalidatePath } from "next/cache";

export default function AtRiskStudentsPage() {
  async function handleIdentify(data: IdentifyAtRiskStudentsInput) {
    "use server";
    try {
      const result = await identifyAtRiskStudents(data);
      revalidatePath("/teacher/at-risk-students");
      return { result };
    } catch (e: any) {
      return { error: e.message || "An unknown error occurred." };
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Intervention Agent</h1>
        <p className="text-muted-foreground">
          Identify at-risk students by analyzing health and attendance data.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Student Analysis</CardTitle>
          <CardDescription>
            Select a student and provide data summaries to generate an intervention analysis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AtRiskStudentForm handleIdentify={handleIdentify} />
        </CardContent>
      </Card>
    </div>
  );
}
