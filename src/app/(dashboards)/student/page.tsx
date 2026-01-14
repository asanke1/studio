import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { studentGrades } from "@/lib/mock-data";

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <p className="text-muted-foreground">Welcome, Ravi! Here's your academic summary.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Grades & Mastery</CardTitle>
          <CardDescription>An overview of your performance in recent topics.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>Topic</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead className="text-right">Mastery Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentGrades.map((item) => (
                <TableRow key={item.subject}>
                  <TableCell className="font-medium">{item.subject}</TableCell>
                  <TableCell>{item.topic}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.grade}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold text-primary">
                    {(item.masteryScore * 100).toFixed(0)}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
