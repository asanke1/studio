"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState, useTransition } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Loader2, ShieldCheck, ShieldAlert } from "lucide-react";
import type { IdentifyAtRiskStudentsOutput } from "@/ai/flows/identify-at-risk-students";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";

const formSchema = z.object({
  studentId: z.string().nonempty("Please select a student."),
  healthData: z.string().min(10, "Health data is required."),
  attendanceData: z.string().min(10, "Attendance data is required."),
});

const students = [
  { id: "STU-001", name: "Ravi Kumar" },
  { id: "STU-002", name: "Priya Sharma" },
  { id: "STU-003", name: "Anjali Singh" },
];

type AtRiskStudentFormProps = {
  handleIdentify: (data: z.infer<typeof formSchema>) => Promise<{
    result?: IdentifyAtRiskStudentsOutput;
    error?: string;
  }>;
};

export function AtRiskStudentForm({ handleIdentify }: AtRiskStudentFormProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<IdentifyAtRiskStudentsOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentId: "STU-003",
      healthData: "Student reported frequent headaches and fatigue. BMI is slightly below average.",
      attendanceData: "Attendance dropped from 98% to 85% in the last month. 3 sick days reported.",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      const { result, error } = await handleIdentify(values);
      if (error) {
        toast({ variant: "destructive", title: "Analysis Failed", description: error });
      } else if (result) {
        toast({ title: "Analysis Complete", description: `Student ${values.studentId} has been analyzed.` });
        setResult(result);
      }
    });
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField control={form.control} name="studentId" render={({ field }) => (
            <FormItem>
              <FormLabel>Student</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl><SelectTrigger><SelectValue placeholder="Select a student" /></SelectTrigger></FormControl>
                <SelectContent>
                  {students.map(s => <SelectItem key={s.id} value={s.id}>{s.name} ({s.id})</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="healthData" render={({ field }) => (
            <FormItem>
              <FormLabel>Health Data Summary</FormLabel>
              <FormControl><Textarea placeholder="e.g., Concerning BMI, frequent nurse visits..." className="min-h-[100px]" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="attendanceData" render={({ field }) => (
            <FormItem>
              <FormLabel>Attendance Data Summary</FormLabel>
              <FormControl><Textarea placeholder="e.g., Attendance dropped by 15%..." className="min-h-[100px]" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Analyze Student
          </Button>
        </form>
      </Form>
      <div>
        {(isPending || result) ? (
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Intervention Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              {isPending && <div className="flex flex-col items-center justify-center text-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /><p className="mt-4 text-muted-foreground">AI is analyzing data... Please wait.</p></div>}
              {result && (
                <div className="space-y-6 animate-in fade-in-50">
                  <Badge variant={result.isAtRisk ? "destructive" : "default"} className={!result.isAtRisk ? "bg-green-600 hover:bg-green-700" : ""}>
                    {result.isAtRisk ? <ShieldAlert className="mr-2 h-4 w-4" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                    {result.isAtRisk ? "At-Risk" : "Not At-Risk"}
                  </Badge>
                  <div>
                    <h3 className="font-semibold text-muted-foreground">Identified Risk Factors</h3>
                    <p className="text-sm mt-1">{result.riskFactors}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-muted-foreground">Intervention Recommendations</h3>
                    <p className="text-sm mt-1 p-3 bg-muted rounded-md">{result.interventionRecommendations}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="flex items-center justify-center h-full rounded-lg border border-dashed text-center">
            <div className="p-8">
              <h3 className="text-lg font-semibold">Waiting for analysis</h3>
              <p className="text-sm text-muted-foreground">The student risk analysis will appear here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
