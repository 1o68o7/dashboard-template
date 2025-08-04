import { Eye, Download, Filter } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Données simulées - à remplacer par des données réelles
const recentLogs = [
  {
    id: "1",
    timestamp: "2024-01-20T10:45:23Z",
    source: "Site Principal", 
    level: "info",
    message: "User login successful for user@example.com",
    ip: "192.168.1.100",
  },
  {
    id: "2",
    timestamp: "2024-01-20T10:44:15Z",
    source: "API Backend",
    level: "error", 
    message: "Database connection timeout after 30s",
    ip: "203.0.113.45",
  },
  {
    id: "3",
    timestamp: "2024-01-20T10:43:08Z",
    source: "App Mobile",
    level: "warning",
    message: "High memory usage detected: 85%",
    ip: "198.51.100.23",
  },
  {
    id: "4",
    timestamp: "2024-01-20T10:42:55Z",
    source: "Site Principal",
    level: "info",
    message: "Page view: /dashboard analytics loaded",
    ip: "192.168.1.101",
  },
  {
    id: "5",
    timestamp: "2024-01-20T10:41:33Z",
    source: "CDN",
    level: "error",
    message: "Failed to serve static asset: image.jpg",
    ip: "203.0.113.67",
  },
];

const levelConfig = {
  error: { variant: "destructive" as const, label: "Erreur" },
  warning: { variant: "default" as const, label: "Attention" },
  info: { variant: "secondary" as const, label: "Info" },
  debug: { variant: "outline" as const, label: "Debug" },
};

export function RecentLogsTable() {
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Logs Récents</CardTitle>
            <CardDescription>
              Les dernières entrées de logs de vos sources
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filtrer
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Horodatage</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Niveau</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>IP</TableHead>
                <TableHead className="w-[70px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentLogs.map((log) => {
                const levelInfo = levelConfig[log.level as keyof typeof levelConfig];

                return (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono text-xs">
                      {formatTime(log.timestamp)}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{log.source}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={levelInfo.variant}>
                        {levelInfo.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-[400px] truncate text-sm" title={log.message}>
                        {log.message}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-xs">{log.ip}</span>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
        
        <div className="flex items-center justify-center pt-4">
          <Button variant="outline" size="sm">
            Voir tous les logs
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}