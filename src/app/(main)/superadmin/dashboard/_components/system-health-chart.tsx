"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Monitor } from "lucide-react";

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
  { time: "00:00", cpu: 45, memory: 60, disk: 75 },
  { time: "04:00", cpu: 52, memory: 58, disk: 76 },
  { time: "08:00", cpu: 78, memory: 72, disk: 78 },
  { time: "12:00", cpu: 85, memory: 80, disk: 80 },
  { time: "16:00", cpu: 92, memory: 85, disk: 82 },
  { time: "20:00", cpu: 68, memory: 70, disk: 79 },
  { time: "24:00", cpu: 45, memory: 62, disk: 77 },
];

const chartConfig = {
  cpu: {
    label: "CPU",
    color: "hsl(var(--chart-1))",
  },
  memory: {
    label: "Mémoire",
    color: "hsl(var(--chart-2))",
  },
  disk: {
    label: "Disque",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

export function SystemHealthChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Monitor className="size-5" />
          Santé du Système
        </CardTitle>
        <CardDescription>
          Utilisation des ressources système au cours des dernières 24h
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="cpu"
              type="natural"
              fill="var(--color-cpu)"
              fillOpacity={0.4}
              stroke="var(--color-cpu)"
              stackId="a"
            />
            <Area
              dataKey="memory"
              type="natural"
              fill="var(--color-memory)"
              fillOpacity={0.4}
              stroke="var(--color-memory)"
              stackId="a"
            />
            <Area
              dataKey="disk"
              type="natural"
              fill="var(--color-disk)"
              fillOpacity={0.4}
              stroke="var(--color-disk)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}