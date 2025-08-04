import { AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";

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

// Données simulées - à remplacer par des données réelles
const errorData = [
  {
    id: "1",
    type: "HTTP 500",
    message: "Internal Server Error - Database Connection",
    count: 142,
    trend: "up",
    trendValue: "+23%",
    lastOccurrence: "Il y a 5 min",
    severity: "critical",
  },
  {
    id: "2",
    type: "HTTP 403",
    message: "Access Denied - Invalid API Key",
    count: 89,
    trend: "down",
    trendValue: "-12%",
    lastOccurrence: "Il y a 12 min",
    severity: "warning",
  },
  {
    id: "3",
    type: "Parsing Error",
    message: "Log Format Validation Failed",
    count: 67,
    trend: "up",
    trendValue: "+8%",
    lastOccurrence: "Il y a 1h",
    severity: "warning",
  },
  {
    id: "4",
    type: "Rate Limit",
    message: "API Request Rate Exceeded",
    count: 45,
    trend: "down",
    trendValue: "-34%",
    lastOccurrence: "Il y a 2h",
    severity: "info",
  },
  {
    id: "5",
    type: "Auth Error",
    message: "JWT Token Expired",
    count: 23,
    trend: "up",
    trendValue: "+15%",
    lastOccurrence: "Il y a 30 min",
    severity: "warning",
  },
];

export function TopErrorsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="size-5" />
          Erreurs Principales
        </CardTitle>
        <CardDescription>
          Les erreurs les plus fréquentes des dernières 24h
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type d'erreur</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Occurrences</TableHead>
              <TableHead>Tendance</TableHead>
              <TableHead>Dernière</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {errorData.map((error) => (
              <TableRow key={error.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        error.severity === "critical"
                          ? "destructive"
                          : error.severity === "warning"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {error.type}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="max-w-[300px] truncate" title={error.message}>
                    {error.message}
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-semibold">{error.count}</span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {error.trend === "up" ? (
                      <TrendingUp className="size-4 text-red-500" />
                    ) : (
                      <TrendingDown className="size-4 text-green-500" />
                    )}
                    <span
                      className={
                        error.trend === "up" ? "text-red-500" : "text-green-500"
                      }
                    >
                      {error.trendValue}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">
                    {error.lastOccurrence}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}