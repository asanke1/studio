import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, GraduationCap, User, Users } from "lucide-react";

const roles = [
  {
    title: "Teacher",
    description: "Access your dashboard to manage classes, grade assignments, and track student progress.",
    href: "/teacher",
    icon: <Users className="h-8 w-8 text-primary" />,
  },
  {
    title: "Student",
    description: "View your grades, complete Q&A sessions, and access personalized study plans.",
    href: "/student",
    icon: <User className="h-8 w-8 text-primary" />,
  },
  {
    title: "Parent",
    description: "Monitor your child's academic performance, attendance, and manage billing.",
    href: "/parent",
    icon: <Users className="h-8 w-8 text-primary" />,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="/" className="flex items-center justify-center" prefetch={false}>
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="ml-2 text-lg font-semibold">EduCore AI</span>
        </Link>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 items-center">
              <div className="flex flex-col justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    The Future of Education is Here
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto">
                    Welcome to EduCore AI, an intelligent partner for teachers, an insightful guide for students, and a transparent window for parents.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full pb-12 md:pb-24 lg:pb-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Select Your Role
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Choose your portal to access a personalized experience.
              </p>
            </div>
            <div className="mx-auto grid w-full max-w-5xl items-start gap-6 sm:grid-cols-2 md:grid-cols-3">
              {roles.map((role) => (
                <Card key={role.title} className="flex flex-col h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  <CardHeader className="items-center pb-4">
                    {role.icon}
                    <CardTitle className="text-2xl">{role.title}</CardTitle>
                    <CardDescription className="text-center">{role.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow flex items-end">
                    <Button asChild className="w-full">
                      <Link href={role.href}>
                        Enter Portal <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} EduCore AI. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
