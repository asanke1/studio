import { PerformanceChart } from "@/components/performance-chart";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, CalendarCheck, Percent } from "lucide-react";
import Link from "next/link";

export default function ParentDashboard() {
    const studentAvatar = PlaceHolderImages.find(p => p.id === "student-photo-1");

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Parent Dashboard</h1>
                <p className="text-muted-foreground">Welcome, Mr. & Mrs. Kumar. Here's an overview of Ravi's progress.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Academic Performance</CardTitle>
                        <CardDescription>Ravi's scores compared to the class average this term.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <PerformanceChart />
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle>Attendance</CardTitle>
                            <CardDescription>Term-to-date attendance record.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center justify-between">
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold">97%</span>
                                <span className="text-sm text-muted-foreground">Present</span>
                            </div>
                            <CalendarCheck className="h-8 w-8 text-green-500" />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle>Overall Mastery</CardTitle>
                            <CardDescription>AI-assessed topic understanding.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center justify-between">
                             <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold">91%</span>
                                <span className="text-sm text-muted-foreground">Mastered</span>
                            </div>
                            <Percent className="h-8 w-8 text-primary" />
                        </CardContent>
                    </Card>
                     <Card className="bg-primary text-primary-foreground">
                        <CardHeader>
                            <CardTitle>Billing & Finance</CardTitle>
                            <CardDescription className="text-primary-foreground/80">Manage tuition and fee payments.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild variant="secondary" className="w-full">
                                <Link href="/parent/billing">Go to Billing <ArrowRight className="ml-2 h-4 w-4"/></Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
