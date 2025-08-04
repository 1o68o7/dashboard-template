import { Shield, AlertTriangle, Eye, Clock } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Données simulées - à remplacer par des données réelles
const securityAlerts = [
  {
    id: "1",
    type: "Tentative de connexion suspecte",
    severity: "high",
    count: 15,
    location: "IP: 192.168.1.100 (FR)",
    time: "Il y a 2 min",
    description: "Multiples tentatives de connexion échouées",
  },
  {
    id: "2",
    type: "API Key compromise potentielle",
    severity: "critical",
    count: 3,
    location: "Endpoint: /api/logs",
    time: "Il y a 15 min",
    description: "Usage anormal d'une clé API",
  },
  {
    id: "3",
    type: "Accès à des données sensibles",
    severity: "medium",
    count: 8,
    location: "User: admin@example.com",
    time: "Il y a 1h",
    description: "Accès hors horaires habituels",
  },
  {
    id: "4",
    type: "Rate limiting déclenché",
    severity: "low",
    count: 45,
    location: "IP: 203.0.113.0 (US)",
    time: "Il y a 2h",
    description: "Trop de requêtes par minute",
  },
];

export function SecurityAlertsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="size-5" />
          Alertes Sécurité
        </CardTitle>
        <CardDescription>
          Événements de sécurité récents nécessitant une attention
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {securityAlerts.map((alert) => (
          <div key={alert.id} className="border-l-4 border-l-orange-500 pl-4 py-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      alert.severity === "critical"
                        ? "destructive"
                        : alert.severity === "high"
                        ? "default"
                        : alert.severity === "medium"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {alert.severity === "critical" && <AlertTriangle className="size-3" />}
                    {alert.severity.toUpperCase()}
                  </Badge>
                  <span className="text-sm font-semibold">×{alert.count}</span>
                </div>
                <h4 className="text-sm font-medium">{alert.type}</h4>
                <p className="text-xs text-muted-foreground">{alert.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" />
                    {alert.time}
                  </span>
                  <span>{alert.location}</span>
                </div>
              </div>
              <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                <Eye className="size-4" />
              </Button>
            </div>
          </div>
        ))}
        
        <div className="pt-4 border-t">
          <Button variant="outline" className="w-full" size="sm">
            Voir toutes les alertes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}