import { Globe, CheckCircle, AlertCircle, XCircle, Clock } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Données simulées - à remplacer par des données réelles
const sources = [
  {
    id: "1",
    name: "Site Principal",
    url: "www.monsite.com",
    status: "active",
    lastLog: "Il y a 2 min",
    logsToday: 1250,
  },
  {
    id: "2", 
    name: "API Backend",
    url: "api.monsite.com",
    status: "active",
    lastLog: "Il y a 1 min",
    logsToday: 890,
  },
  {
    id: "3",
    name: "App Mobile",
    url: "mobile.monsite.com",
    status: "warning",
    lastLog: "Il y a 15 min",
    logsToday: 234,
  },
  {
    id: "4",
    name: "CDN",
    url: "cdn.monsite.com",
    status: "error",
    lastLog: "Il y a 2h",
    logsToday: 12,
  },
];

const statusConfig = {
  active: { label: "Actif", icon: CheckCircle, variant: "default" as const, color: "text-green-500" },
  warning: { label: "Attention", icon: AlertCircle, variant: "secondary" as const, color: "text-yellow-500" },
  error: { label: "Erreur", icon: XCircle, variant: "destructive" as const, color: "text-red-500" },
  inactive: { label: "Inactif", icon: Clock, variant: "outline" as const, color: "text-gray-500" },
};

export function SourcesStatusPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="size-5" />
          Sources de Logs
        </CardTitle>
        <CardDescription>
          Statut et activité de vos sources configurées
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {sources.map((source) => {
          const statusInfo = statusConfig[source.status as keyof typeof statusConfig];
          const StatusIcon = statusInfo.icon;

          return (
            <div key={source.id} className="border rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{source.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{source.url}</div>
                </div>
                <Badge variant={statusInfo.variant} className="ml-2">
                  <StatusIcon className="mr-1 size-3" />
                  {statusInfo.label}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Dernier log: {source.lastLog}</span>
                <span>{source.logsToday} logs aujourd'hui</span>
              </div>
            </div>
          );
        })}
        
        <div className="pt-2 border-t text-center">
          <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Gérer les sources →
          </button>
        </div>
      </CardContent>
    </Card>
  );
}