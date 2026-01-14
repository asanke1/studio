import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { qaSessions } from "@/lib/mock-data";
import { Check, Clock } from "lucide-react";

export default function QASessionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Q&A Sessions</h1>
        <p className="text-muted-foreground">
          Complete these "Quick Checks" to test your understanding of recent topics.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Sessions</CardTitle>
          <CardDescription>
            Click on a pending session to start the Q&A.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {qaSessions.map((session, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="font-medium">
                  <div className="flex items-center gap-4">
                    <span>{session.title}</span>
                    <Badge variant={session.status === 'Completed' ? 'secondary' : 'default'}>
                      {session.status === 'Completed' ? <Check className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                      {session.status}
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-muted-foreground">
                      This is a quick check with {session.questions} questions to assess your comprehension.
                    </p>
                    {session.status === 'Pending' ? (
                      <Button className="mt-4">Start Session</Button>
                    ) : (
                      <p className="mt-4 text-sm font-semibold text-green-600">You have already completed this session.</p>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
