"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartTooltipContent, ChartContainer } from "@/components/ui/chart";
import { classPerformance } from "@/lib/mock-data";

const chartConfig = {
  classAverage: {
    label: "Class Average",
    color: "hsl(var(--secondary))",
  },
  yourChild: {
    label: "Your Child's Score",
    color: "hsl(var(--primary))",
  },
};

export function PerformanceChart() {
  const data = classPerformance.map(item => ({
    ...item,
    "Your Child's Score": item["Your Child"]
  }));
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="subject" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            domain={[50, 100]}
            fontSize={12}
          />
          <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} content={<ChartTooltipContent />} />
          <Bar dataKey="Class Average" fill="var(--color-classAverage)" radius={4} />
          <Bar dataKey="Your Child's Score" fill="var(--color-yourChild)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
