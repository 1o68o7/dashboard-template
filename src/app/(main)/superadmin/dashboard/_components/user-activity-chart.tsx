"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Users } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Données simulées - à remplacer par des données réelles
const chartData = [
  { day: "Lun", connexions: 450, inscriptions: 12 },
  { day: "Mar", connexions: 520, inscriptions: 18 },
  { day: "Mer", connexions: 380, inscriptions: 8 },
  { day: "Jeu", connexions: 620, inscriptions: 25 },
  { day: "Ven", connexions: 720, inscriptions: 32 },
  { day: "Sam", connexions: 280, inscriptions: 6 },
  { day: "Dim", connexions: 190, inscriptions: 4 },
];

const chartConfig = {
  connexions: {
    label: "Connexions",
    color: "hsl(var(--chart-1))",
  },
  inscriptions: {
    label: "Inscriptions",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function UserActivityChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="size-5" />
          Activité Utilisateurs
        </CardTitle>
        <CardDescription>
          Connexions et inscriptions au cours de la dernière semaine
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="connexions" fill="var(--color-connexions)" radius={4} />
            <Bar dataKey="inscriptions" fill="var(--color-inscriptions)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}