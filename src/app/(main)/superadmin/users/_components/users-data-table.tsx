"use client";

import { useState } from "react";
import { 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2, 
  Shield, 
  UserX, 
  Clock,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";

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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Données simulées - à remplacer par des données réelles
const usersData = [
  {
    id: "1",
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@example.com",
    role: "manager-agency",
    status: "active",
    lastLogin: "2024-01-20T10:30:00Z",
    createdAt: "2023-06-15T09:00:00Z",
    ipAddress: "192.168.1.100",
    location: "Paris, FR",
    organization: "TechCorp",
  },
  {
    id: "2",
    firstName: "Marie",
    lastName: "Martin", 
    email: "marie.martin@example.com",
    role: "user-standard",
    status: "active",
    lastLogin: "2024-01-20T08:15:00Z",
    createdAt: "2023-08-22T14:30:00Z",
    ipAddress: "203.0.113.45",
    location: "Lyon, FR",
    organization: "StartupXYZ",
  },
  {
    id: "3",
    firstName: "Pierre",
    lastName: "Leroy",
    email: "pierre.leroy@example.com",
    role: "admin-system",
    status: "suspended",
    lastLogin: "2024-01-18T16:45:00Z",
    createdAt: "2023-03-10T11:00:00Z",
    ipAddress: "198.51.100.23",
    location: "Marseille, FR",
    organization: "BigCorp",
  },
  {
    id: "4",
    firstName: "Sophie",
    lastName: "Bernard",
    email: "sophie.bernard@example.com",
    role: "admin-security",
    status: "active",
    lastLogin: "2024-01-20T12:00:00Z",
    createdAt: "2023-01-05T08:30:00Z",
    ipAddress: "192.0.2.15",
    location: "Toulouse, FR",
    organization: null,
  },
  {
    id: "5",
    firstName: "Thomas",
    lastName: "Petit",
    email: "thomas.petit@example.com",
    role: "user-standard",
    status: "inactive",
    lastLogin: "2024-01-15T20:30:00Z",
    createdAt: "2023-11-30T16:45:00Z",
    ipAddress: "203.0.113.67",
    location: "Nice, FR",
    organization: "Freelancer",
  },
];

const roleLabels = {
  "superadmin": "Superadmin",
  "admin-system": "Admin Système",
  "admin-security": "Admin Sécurité", 
  "manager-agency": "Manager Agence",
  "user-standard": "Utilisateur",
};

const statusConfig = {
  active: { label: "Actif", icon: CheckCircle, variant: "default" as const },
  inactive: { label: "Inactif", icon: Clock, variant: "secondary" as const },
  suspended: { label: "Suspendu", icon: AlertCircle, variant: "destructive" as const },
  banned: { label: "Banni", icon: XCircle, variant: "destructive" as const },
};

export function UsersDataTable() {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="size-5" />
          Gestion des Utilisateurs
        </CardTitle>
        <CardDescription>
          Liste complète des utilisateurs avec détails et actions de gestion
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Utilisateur</TableHead>
                <TableHead>Rôle</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Dernière connexion</TableHead>
                <TableHead>Localisation</TableHead>
                <TableHead>Organisation</TableHead>
                <TableHead className="w-[70px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usersData.map((user) => {
                const statusInfo = statusConfig[user.status as keyof typeof statusConfig];
                const StatusIcon = statusInfo.icon;

                return (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={`/avatars/${user.id}.jpg`} />
                          <AvatarFallback>{getInitials(user.firstName, user.lastName)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{user.firstName} {user.lastName}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {roleLabels[user.role as keyof typeof roleLabels]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusInfo.variant}>
                        <StatusIcon className="mr-1 size-3" />
                        {statusInfo.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{formatDate(user.lastLogin)}</div>
                        <div className="text-muted-foreground">IP: {user.ipAddress}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <MapPin className="size-3" />
                        {user.location}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{user.organization || "Aucune"}</span>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            Voir détails
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <UserX className="mr-2 h-4 w-4" />
                            Suspendre
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-4">
          <div className="text-sm text-muted-foreground">
            Affichage de 1 à 5 sur 12,847 utilisateurs
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              Précédent
            </Button>
            <Button variant="outline" size="sm">
              Suivant
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}