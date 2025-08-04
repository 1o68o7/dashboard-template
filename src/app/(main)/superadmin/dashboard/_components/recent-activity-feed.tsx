import { Activity, User, Settings, Database, Key, AlertTriangle } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Données simulées - à remplacer par des données réelles
const activityData = [
  {
    id: "1",
    type: "user_registration",
    message: "Nouvel utilisateur inscrit",
    details: "john.doe@example.com s'est inscrit",
    timestamp: "Il y a 5 min",
    icon: User,
    severity: "info",
  },
  {
    id: "2",
    type: "system_error",
    message: "Erreur système détectée",
    details: "Database connection timeout sur le serveur principal",
    timestamp: "Il y a 12 min",
    icon: AlertTriangle,
    severity: "error",
  },
  {
    id: "3",
    type: "api_key_created",
    message: "Nouvelle clé API générée",
    details: "Clé API créée pour l'organisation 'TechCorp'",
    timestamp: "Il y a 1h",
    icon: Key,
    severity: "info",
  },
  {
    id: "4",
    type: "config_change",
    message: "Configuration système modifiée",
    details: "Limite de taux d'API mise à jour par admin@system.com",
    timestamp: "Il y a 2h",
    icon: Settings,
    severity: "warning",
  },
  {
    id: "5",
    type: "backup_completed",
    message: "Sauvegarde des données terminée",
    details: "Backup automatique de 2.3GB completed successfully",
    timestamp: "Il y a 4h",
    icon: Database,
    severity: "success",
  },
  {
    id: "6",
    type: "user_login",
    message: "Connexion d'un superadmin",
    details: "super.admin@system.com s'est connecté depuis Paris, FR",
    timestamp: "Il y a 6h",
    icon: User,
    severity: "info",
  },
];

export function RecentActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="size-5" />
          Activité Récente
        </CardTitle>
        <CardDescription>
          Événements système et activité utilisateur en temps réel
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activityData.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex items-start gap-3 pb-3 border-b border-border/50 last:border-0 last:pb-0">
                <div className="flex-shrink-0">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      <Icon className="size-4" />
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <Badge
                      variant={
                        activity.severity === "error"
                          ? "destructive"
                          : activity.severity === "warning"
                          ? "default"
                          : activity.severity === "success"
                          ? "secondary"
                          : "outline"
                      }
                      className="text-xs px-1.5 py-0.5"
                    >
                      {activity.severity}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.details}</p>
                  <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 pt-4 border-t text-center">
          <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Voir l'historique complet →
          </button>
        </div>
      </CardContent>
    </Card>
  );
}