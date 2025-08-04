import { Crown, Calendar, Check } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export function CurrentPlanCard() {
  const planData = {
    name: "Plan Pro",
    price: "€29",
    period: "mois",
    renewal: "2024-02-20",
    features: [
      "100,000 logs/mois",
      "8 sources de données", 
      "Alertes personnalisées",
      "Export CSV/JSON",
      "Support prioritaire",
    ],
    usage: {
      logs: { current: 67420, limit: 100000 },
      sources: { current: 6, limit: 8 },
    },
  };

  const logsPercentage = (planData.usage.logs.current / planData.usage.logs.limit) * 100;
  const sourcesPercentage = (planData.usage.sources.current / planData.usage.sources.limit) * 100;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Crown className="size-5 text-yellow-500" />
              {planData.name}
            </CardTitle>
            <CardDescription>
              Votre plan actuel et utilisation
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{planData.price}</div>
            <div className="text-sm text-muted-foreground">/{planData.period}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Renewal Date */}
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="size-4" />
          <span>Renouvellement le {new Date(planData.renewal).toLocaleDateString('fr-FR')}</span>
          <Badge variant="outline">Actif</Badge>
        </div>

        {/* Usage Overview */}
        <div className="space-y-4">
          <h4 className="font-medium">Utilisation actuelle</h4>
          
          {/* Logs Usage */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Logs collectés</span>
              <span>{planData.usage.logs.current.toLocaleString()} / {planData.usage.logs.limit.toLocaleString()}</span>
            </div>
            <Progress value={logsPercentage} className="h-2" />
            <div className="text-xs text-muted-foreground">
              {Math.round(logsPercentage)}% utilisé ce mois
            </div>
          </div>

          {/* Sources Usage */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Sources configurées</span>
              <span>{planData.usage.sources.current} / {planData.usage.sources.limit}</span>
            </div>
            <Progress value={sourcesPercentage} className="h-2" />
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <h4 className="font-medium">Fonctionnalités incluses</h4>
          <div className="grid gap-2">
            {planData.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <Check className="size-4 text-green-500" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}