import { Bell, AlertTriangle, Info, CheckCircle } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Données simulées - à remplacer par des données réelles
const alerts = [
  {
    id: "1",
    type: "warning",
    title: "Volume élevé détecté",
    message: "3x plus de logs que la moyenne sur API Backend",
    time: "Il y a 5 min",
  },
  {
    id: "2",
    type: "error", 
    title: "Source hors ligne",
    message: "CDN ne répond plus depuis 2h",
    time: "Il y a 2h",
  },
  {
    id: "3",
    type: "info",
    title: "Nouvelle configuration",
    message: "Règles d'alerte mises à jour avec succès",
    time: "Il y a 1h",
  },
];

const alertConfig = {
  error: { icon: AlertTriangle, variant: "destructive" as const, color: "text-red-500" },
  warning: { icon: AlertTriangle, variant: "default" as const, color: "text-yellow-500" },
  info: { icon: Info, variant: "secondary" as const, color: "text-blue-500" },
  success: { icon: CheckCircle, variant: "outline" as const, color: "text-green-500" },
};

export function AlertsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="size-5" />
          Alertes Récentes
        </CardTitle>
        <CardDescription>
          {alerts.length} alertes nécessitent votre attention
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => {
          const alertInfo = alertConfig[alert.type as keyof typeof alertConfig];
          const AlertIcon = alertInfo.icon;

          return (
            <div key={alert.id} className="border-l-4 border-l-orange-500 pl-3 py-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <AlertIcon className={`size-4 ${alertInfo.color}`} />
                  <span className="text-sm font-medium">{alert.title}</span>
                  <Badge variant={alertInfo.variant} className="text-xs">
                    {alert.type.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{alert.message}</p>
                <p className="text-xs text-muted-foreground">{alert.time}</p>
              </div>
            </div>
          );
        })}
        
        <div className="pt-2 border-t text-center">
          <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Voir toutes les alertes →
          </button>
        </div>
      </CardContent>
    </Card>
  );
}