"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState, useTransition } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Loader2 } from "lucide-react";
import type { GradeHandwrittenAssignmentOutput } from "@/ai/flows/grade-handwritten-assignments";

const formSchema = z.object({
  answerSheet: z.instanceof(File).refine(file => file.size > 0, "An image file is required.").refine(file => file.type.startsWith("image/"), "File must be an image."),
  markingScheme: z.string().min(10, "Marking scheme must be at least 10 characters long."),
});

type GradeAssignmentFormProps = {
  handleGradeAssignment: (formData: FormData) => Promise<{
    result?: GradeHandwrittenAssignmentOutput;
    error?: string;
  }>;
};

export function GradeAssignmentForm({ handleGradeAssignment }: GradeAssignmentFormProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<GradeHandwrittenAssignmentOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      markingScheme: "Q1: Correct answer is 'Mitochondria'. (5 marks)\nQ2: Explain photosynthesis. (10 marks)\n- Correct equation (5 marks)\n- Explanation of light/dark reaction (5 marks)",
    },
  });
  
  const fileRef = form.register("answerSheet");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const formData = new FormData();
    formData.append("answerSheet", values.answerSheet);
    formData.append("markingScheme", values.markingScheme);

    setResult(null);

    startTransition(async () => {
      const { result, error } = await handleGradeAssignment(formData);
      if (error) {
        toast({
          variant: "destructive",
          title: "Grading Failed",
          description: error,
        });
      } else if (result) {
        toast({
          title: "Grading Complete",
          description: `The assignment has been graded successfully. Score: ${result.studentScore}`,
        });
        setResult(result);
        form.reset();
      }
    });
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="answerSheet"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Answer Sheet Image</FormLabel>
                <FormControl>
                  <Input type="file" accept="image/*" {...fileRef} />
                </FormControl>
                <FormDescription>
                  Upload a clear image of the handwritten assignment.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="markingScheme"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Marking Scheme</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., Q1: 10 marks for correct formula. Q2: 5 marks for..."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Provide the official marking scheme for the assignment.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Grade Assignment
          </Button>
        </form>
      </Form>
      <div>
        {(isPending || result) ? (
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Grading Result</CardTitle>
              <CardDescription>The AI is processing the assignment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
            {isPending && (
                <div className="flex flex-col items-center justify-center h-full text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="mt-4 text-muted-foreground">AI is grading... Please wait.</p>
                </div>
            )}
            {result && (
              <div className="space-y-4 animate-in fade-in-50">
                <div>
                  <h3 className="font-semibold text-muted-foreground">Final Score</h3>
                  <p className="text-4xl font-bold text-primary">{result.studentScore}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-muted-foreground">Feedback</h3>
                  <p className="text-sm">{result.feedback}</p>
                </div>
              </div>
            )}
            </CardContent>
          </Card>
        ) : (
           <div className="flex items-center justify-center h-full rounded-lg border border-dashed text-center">
             <div className="p-8">
              <h3 className="text-lg font-semibold">Waiting for submission</h3>
              <p className="text-sm text-muted-foreground">The grading result will appear here once you submit an assignment.</p>
             </div>
           </div>
        )}
      </div>
    </div>
  );
}
