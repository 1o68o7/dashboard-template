"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { BarChart3 } from "lucide-react";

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
  { day: "Lun", logs: 2340, errors: 12 },
  { day: "Mar", logs: 2180, errors: 8 },
  { day: "Mer", logs: 2890, errors: 15 },
  { day: "Jeu", logs: 3120, errors: 18 },
  { day: "Ven", logs: 3580, errors: 23 },
  { day: "Sam", logs: 1890, errors: 7 },
  { day: "Dim", logs: 1456, errors: 5 },
];

const chartConfig = {
  logs: {
    label: "Logs collectés",
    color: "hsl(var(--chart-1))",
  },
  errors: {
    label: "Erreurs",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function LogsVolumeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="size-5" />
          Volume des Logs
        </CardTitle>
        <CardDescription>
          Collecte et erreurs au cours des 7 derniers jours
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
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `${value}`}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="logs"
              type="natural"
              fill="var(--color-logs)"
              fillOpacity={0.4}
              stroke="var(--color-logs)"
              stackId="a"
            />
            <Area
              dataKey="errors"
              type="natural"
              fill="var(--color-errors)"
              fillOpacity={0.4}
              stroke="var(--color-errors)"
              stackId="b"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}