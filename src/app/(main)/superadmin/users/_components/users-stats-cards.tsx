import { TrendingUp, TrendingDown, Users, UserPlus, UserX, Clock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

// Données simulées - à remplacer par des appels API réels
const statsData = [
  {
    title: "Total Utilisateurs",
    value: "12,847",
    change: "+8.2%",
    trend: "up",
    description: "Utilisateurs inscrits",
    icon: Users,
  },
  {
    title: "Nouveaux Aujourd'hui",
    value: "47",
    change: "+12.5%",
    trend: "up", 
    description: "Inscriptions du jour",
    icon: UserPlus,
  },
  {
    title: "Utilisateurs Actifs",
    value: "3,421",
    change: "+5.8%",
    trend: "up",
    description: "Connectés cette semaine",
    icon: Clock,
  },
  {
    title: "Comptes Désactivés",
    value: "127",
    change: "-15.3%",
    trend: "down",
    description: "Comptes suspendus/bannis",
    icon: UserX,
  },
];

export function UsersStatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statsData.map((stat, index) => {
        const Icon = stat.icon;
        const isPositive = stat.trend === "up";
        
        return (
          <Card key={index} className="@container/card">
            <CardHeader>
              <CardDescription className="flex items-center gap-2">
                <Icon className="size-4" />
                {stat.title}
              </CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {stat.value}
              </CardTitle>
              <CardAction>
                <Badge variant={isPositive ? "default" : "secondary"}>
                  {isPositive ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                  {stat.change}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {isPositive ? "Croissance positive" : "Diminution"}
                {isPositive ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}
              </div>
              <div className="text-muted-foreground">{stat.description}</div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}