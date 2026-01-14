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
import { Loader2, FileCheck2, AlertTriangle, Percent } from "lucide-react";
import type { VerifyCurriculumAlignmentOutput } from "@/ai/flows/verify-curriculum-alignment";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";

const formSchema = z.object({
  lessonNotes: z.string().min(20, "Lesson notes must be at least 20 characters long."),
  syllabusLink: z.string().min(3, "Syllabus link is required.").regex(/^[A-Z]{3}-\d{1,2}-\d{2}\.\d$/, "Syllabus code format must be e.g., SCI-8-01.2"),
  studentPreferredLanguage: z.enum(['Sinhala', 'Tamil']),
  classSize: z.coerce.number().int().positive("Class size must be a positive number."),
});

type VerifyCurriculumFormProps = {
  handleVerify: (data: z.infer<typeof formSchema>) => Promise<{
    result?: VerifyCurriculumAlignmentOutput;
    error?: string;
  }>;
};

export function VerifyCurriculumForm({ handleVerify }: VerifyCurriculumFormProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<VerifyCurriculumAlignmentOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      lessonNotes: "Today's lesson covers the basic structure of a plant cell, including the cell wall, cell membrane, cytoplasm, nucleus, and vacuole. We will discuss the function of each part.",
      syllabusLink: "SCI-8-01.2",
      studentPreferredLanguage: "Sinhala",
      classSize: 30,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      const { result, error } = await handleVerify(values);
      if (error) {
        toast({ variant: "destructive", title: "Verification Failed", description: error });
      } else if (result) {
        toast({ title: "Verification Complete", description: "The curriculum alignment has been checked." });
        setResult(result);
      }
    });
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField control={form.control} name="lessonNotes" render={({ field }) => (
            <FormItem>
              <FormLabel>Lesson Notes</FormLabel>
              <FormControl><Textarea placeholder="Enter the content of your lesson plan here..." className="min-h-[120px]" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <div className="grid sm:grid-cols-3 gap-4">
            <FormField control={form.control} name="syllabusLink" render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel>Syllabus Topic Code</FormLabel>
                <FormControl><Input placeholder="e.g., SCI-8-01.2" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="classSize" render={({ field }) => (
              <FormItem>
                <FormLabel>Class Size</FormLabel>
                <FormControl><Input type="number" placeholder="30" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
          <FormField control={form.control} name="studentPreferredLanguage" render={({ field }) => (
            <FormItem>
              <FormLabel>Q&A Language</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl><SelectTrigger><SelectValue placeholder="Select a language" /></SelectTrigger></FormControl>
                <SelectContent>
                  <SelectItem value="Sinhala">Sinhala</SelectItem>
                  <SelectItem value="Tamil">Tamil</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>The language for the student Q&A session.</FormDescription>
              <FormMessage />
            </FormItem>
          )} />
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Verify Alignment
          </Button>
        </form>
      </Form>
      <div>
        {(isPending || result) ? (
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Verification Result</CardTitle>
            </CardHeader>
            <CardContent>
              {isPending && <div className="flex flex-col items-center justify-center text-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /><p className="mt-4 text-muted-foreground">AI is analyzing... Please wait.</p></div>}
              {result && (
                <div className="space-y-6 animate-in fade-in-50">
                   <div className="flex justify-between items-center">
                    {result.incompleteFlag ? (
                        <Badge variant="destructive"><AlertTriangle className="mr-2 h-4 w-4" />Requires Reteach</Badge>
                    ) : (
                        <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200"><FileCheck2 className="mr-2 h-4 w-4" />Aligned</Badge>
                    )}
                     <div className="flex items-center gap-2">
                        <Percent className="h-5 w-5 text-muted-foreground" />
                        <span className="text-xl font-bold">{result.masteryLevel}%</span>
                        <span className="text-xs text-muted-foreground">Mastery</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-muted-foreground">Alignment Report</h3>
                    <p className="text-sm mt-1">{result.alignmentReport}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-muted-foreground">Generated Q&A Session</h3>
                    <p className="text-sm mt-1 p-3 bg-muted rounded-md">{result.qaSession}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="flex items-center justify-center h-full rounded-lg border border-dashed text-center">
            <div className="p-8">
              <h3 className="text-lg font-semibold">Waiting for submission</h3>
              <p className="text-sm text-muted-foreground">The verification report will appear here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
