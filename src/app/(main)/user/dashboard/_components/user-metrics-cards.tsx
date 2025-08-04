import { TrendingUp, TrendingDown, Database, AlertTriangle, CheckCircle, Globe } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

// Données simulées - à remplacer par des appels API réels
const metricsData = [
  {
    title: "Logs Collectés",
    value: "45,230",
    change: "+12.5%",
    trend: "up",
    description: "Volume total ce mois",
    icon: Database,
  },
  {
    title: "Sources Actives",
    value: "8",
    change: "+1",
    trend: "up",
    description: "Sites en cours de monitoring",
    icon: Globe,
  },
  {
    title: "Erreurs Détectées",
    value: "23",
    change: "-15.3%",
    trend: "down",
    description: "Erreurs cette semaine",
    icon: AlertTriangle,
  },
  {
    title: "Disponibilité",
    value: "99.2%",
    change: "+0.3%",
    trend: "up",
    description: "Uptime moyen des sources",
    icon: CheckCircle,
  },
];

export function UserMetricsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metricsData.map((metric, index) => {
        const Icon = metric.icon;
        const isPositive = metric.trend === "up";
        
        return (
          <Card key={index} className="@container/card">
            <CardHeader>
              <CardDescription className="flex items-center gap-2">
                <Icon className="size-4" />
                {metric.title}
              </CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {metric.value}
              </CardTitle>
              <CardAction>
                <Badge variant={isPositive ? "default" : "secondary"}>
                  {isPositive ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                  {metric.change}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {isPositive ? "Performance stable" : "Amélioration"}
                {isPositive ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}
              </div>
              <div className="text-muted-foreground">{metric.description}</div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}