import { TrendingUp, TrendingDown, Users, Activity, Database, AlertTriangle, Clock, CreditCard } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

// Simulated data - à remplacer par des appels API réels
const kpiData = [
  {
    title: "Utilisateurs Inscrits",
    value: "12,847",
    change: "+8.2%",
    trend: "up",
    description: "Nouveaux utilisateurs ce mois",
    icon: Users,
  },
  {
    title: "Connexions Actives",
    value: "3,421",
    change: "+12.5%",
    trend: "up",
    description: "Sessions actives actuellement",
    icon: Activity,
  },
  {
    title: "Logs Collectés",
    value: "2.8M",
    change: "+15.3%",
    trend: "up",
    description: "Volume total ce mois",
    icon: Database,
  },
  {
    title: "Erreurs Détectées",
    value: "127",
    change: "-23.1%",
    trend: "down",
    description: "Erreurs système cette semaine",
    icon: AlertTriangle,
  },
  {
    title: "Uptime Système",
    value: "99.9%",
    change: "+0.1%",
    trend: "up",
    description: "Disponibilité moyenne 30j",
    icon: Clock,
  },
  {
    title: "Revenus Mensuel",
    value: "€45,230",
    change: "+18.7%",
    trend: "up",
    description: "Chiffre d'affaires ce mois",
    icon: CreditCard,
  },
];

export function KPICards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @3xl/main:grid-cols-3 @6xl/main:grid-cols-6">
      {kpiData.map((kpi, index) => {
        const Icon = kpi.icon;
        const isPositive = kpi.trend === "up";
        
        return (
          <Card key={index} className="@container/card">
            <CardHeader>
              <CardDescription className="flex items-center gap-2">
                <Icon className="size-4" />
                {kpi.title}
              </CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {kpi.value}
              </CardTitle>
              <CardAction>
                <Badge variant={isPositive ? "default" : "secondary"}>
                  {isPositive ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                  {kpi.change}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {isPositive ? "Tendance positive" : "Amélioration nécessaire"}
                {isPositive ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}
              </div>
              <div className="text-muted-foreground">{kpi.description}</div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}