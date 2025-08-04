import { Activity, Globe, Smartphone, Monitor, Clock, XCircle } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Données simulées - à remplacer par des données réelles
const activeSessions = [
  {
    id: "1",
    userId: "user_123",
    userName: "Jean Dupont",
    email: "jean.dupont@example.com",
    device: "Desktop",
    browser: "Chrome 120",
    os: "Windows 11",
    location: "Paris, FR",
    ipAddress: "192.168.1.100",
    startTime: "2024-01-20T08:30:00Z",
    lastActivity: "2024-01-20T10:45:00Z",
    sessionDuration: "2h 15m",
  },
  {
    id: "2", 
    userId: "user_456",
    userName: "Marie Martin",
    email: "marie.martin@example.com",
    device: "Mobile",
    browser: "Safari 17",
    os: "iOS 17",
    location: "Lyon, FR", 
    ipAddress: "203.0.113.45",
    startTime: "2024-01-20T09:15:00Z",
    lastActivity: "2024-01-20T10:40:00Z",
    sessionDuration: "1h 25m",
  },
  {
    id: "3",
    userId: "user_789", 
    userName: "Pierre Leroy",
    email: "pierre.leroy@example.com",
    device: "Desktop",
    browser: "Firefox 121",
    os: "macOS 14",
    location: "Marseille, FR",
    ipAddress: "198.51.100.23",
    startTime: "2024-01-20T07:00:00Z",
    lastActivity: "2024-01-20T10:30:00Z",
    sessionDuration: "3h 30m",
  },
  {
    id: "4",
    userId: "user_012",
    userName: "Sophie Bernard", 
    email: "sophie.bernard@example.com",
    device: "Tablet",
    browser: "Edge 120",
    os: "Android 14",
    location: "Toulouse, FR",
    ipAddress: "192.0.2.15",
    startTime: "2024-01-20T10:00:00Z",
    lastActivity: "2024-01-20T10:35:00Z",
    sessionDuration: "35m",
  },
];

const getDeviceIcon = (device: string) => {
  switch (device.toLowerCase()) {
    case "mobile":
      return Smartphone;
    case "tablet":
      return Smartphone;
    case "desktop":
    default:
      return Monitor;
  }
};

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
};

const formatTime = (dateString: string) => {
  return new Date(dateString).toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export function ActiveSessionsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="size-5" />
          Sessions Actives
        </CardTitle>
        <CardDescription>
          {activeSessions.length} sessions utilisateur en cours
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeSessions.map((session) => {
          const DeviceIcon = getDeviceIcon(session.device);
          
          return (
            <div key={session.id} className="border rounded-lg p-3 space-y-3">
              {/* User Info */}
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-xs">
                    {getInitials(session.userName)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{session.userName}</div>
                  <div className="text-xs text-muted-foreground truncate">{session.email}</div>
                </div>
              </div>

              {/* Session Details */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <DeviceIcon className="size-4 text-muted-foreground" />
                  <span className="text-xs">{session.device}</span>
                  <Badge variant="outline" className="text-xs px-1 py-0">
                    {session.browser}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2">
                  <Globe className="size-4 text-muted-foreground" />
                  <span className="text-xs">{session.location}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-muted-foreground" />
                  <span className="text-xs">
                    Début: {formatTime(session.startTime)}
                  </span>
                </div>
                
                <div className="text-xs text-muted-foreground">
                  Durée: {session.sessionDuration}
                </div>
                
                <div className="text-xs text-muted-foreground">
                  IP: {session.ipAddress}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-7 px-2 text-xs text-destructive hover:text-destructive"
                >
                  <XCircle className="size-3 mr-1" />
                  Terminer
                </Button>
              </div>
            </div>
          );
        })}
        
        {/* View All */}
        <div className="pt-2 border-t">
          <Button variant="outline" className="w-full" size="sm">
            Voir toutes les sessions
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}