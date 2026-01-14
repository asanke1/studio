import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { recentActivity } from "@/lib/mock-data";
import { ArrowRight, BookCheck, ClipboardCheck, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { PerformanceChart } from "@/components/performance-chart";

const featureCards = [
  {
    title: "Grade Assignments",
    description: "Use the OCR agent to grade handwritten work automatically.",
    href: "/teacher/grade-assignments",
    icon: <ClipboardCheck className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: "Verify Curriculum",
    description: "Check lesson notes against the syllabus and assess student comprehension.",
    href: "/teacher/verify-curriculum",
    icon: <BookCheck className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: "At-Risk Students",
    description: "Identify and support students who may need intervention.",
    href: "/teacher/at-risk-students",
    icon: <ShieldAlert className="h-6 w-6 text-muted-foreground" />,
  },
];

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Dr. Anya Sharma!</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featureCards.map((feature) => (
          <Card key={feature.title} className="flex flex-col transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{feature.title}</CardTitle>
              {feature.icon}
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-xs text-muted-foreground">{feature.description}</p>
            </CardContent>
            <div className="p-4 pt-0">
               <Link href={feature.href} className="text-sm font-medium text-primary hover:underline flex items-center">
                Go to feature <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Class Performance</CardTitle>
            <CardDescription>Average scores across your subjects for the last term.</CardDescription>
          </CardHeader>
          <CardContent>
            <PerformanceChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>A log of your recent actions in the system.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Activity</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivity.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell className="font-medium">{activity.activity}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{activity.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
