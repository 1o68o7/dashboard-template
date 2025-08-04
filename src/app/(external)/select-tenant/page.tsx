"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, ArrowRight, Crown, Users, CheckCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Tenant {
  id: string;
  name: string;
  plan: "free" | "pro" | "enterprise";
  status: "active" | "trial" | "suspended";
  userRole: string;
  lastAccess?: string;
  memberCount?: number;
  logo?: string;
}

export default function SelectTenantPage() {
  const router = useRouter();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadAvailableTenants();
  }, []);

  const loadAvailableTenants = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        router.push("/auth/login");
        return;
      }

      const response = await fetch("/api/auth/tenants", {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Erreur lors du chargement des accès");
      }

      const data = await response.json();
      setTenants(data.tenants || []);

      // Si un seul tenant, redirection automatique
      if (data.tenants?.length === 1) {
        selectTenant(data.tenants[0]);
        return;
      }

    } catch (error) {
      console.error("Erreur:", error);
      setError("Impossible de charger vos accès. Veuillez vous reconnecter.");
    } finally {
      setLoading(false);
    }
  };

  const selectTenant = async (tenant: Tenant) => {
    try {
      // Sauvegarder le tenant sélectionné
      localStorage.setItem("currentTenantId", tenant.id);
      
      // Appeler l'API pour valider et obtenir le contexte complet
      const token = localStorage.getItem("authToken");
      const response = await fetch(`/api/tenants/${tenant.id}/switch`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Impossible d'accéder à ce client");
      }

      // Redirection vers le dashboard du tenant
      router.push(`/tenant/${tenant.id}/dashboard`);

    } catch (error) {
      console.error("Erreur de sélection:", error);
      setError("Impossible d'accéder à ce client. Veuillez réessayer.");
    }
  };

  const getPlanBadgeVariant = (plan: string) => {
    switch (plan) {
      case "enterprise": return "default";
      case "pro": return "secondary";
      case "free": return "outline";
      default: return "outline";
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active": return "default";
      case "trial": return "secondary";
      case "suspended": return "destructive";
      default: return "outline";
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role.toLowerCase()) {
      case "tenant-owner": return Crown;
      case "tenant-admin": return Users;
      default: return CheckCircle;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Chargement de vos accès...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={() => router.push("/auth/login")}>
            Retour à la connexion
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Sélectionnez votre espace de travail
          </h1>
          <p className="text-gray-600">
            Vous avez accès à {tenants.length} client{tenants.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tenants.map((tenant) => {
            const RoleIcon = getRoleIcon(tenant.userRole);
            
            return (
              <Card 
                key={tenant.id} 
                className="cursor-pointer hover:shadow-lg transition-shadow duration-200"
                onClick={() => selectTenant(tenant)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback>
                          <Building2 className="h-6 w-6" />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{tenant.name}</CardTitle>
                        <CardDescription>
                          {tenant.userRole.replace("tenant-", "").replace("-", " ")}
                        </CardDescription>
                      </div>
                    </div>
                    <RoleIcon className="h-5 w-5 text-muted-foreground" />
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3">
                    {/* Plan et Statut */}
                    <div className="flex items-center justify-between">
                      <Badge variant={getPlanBadgeVariant(tenant.plan)}>
                        {tenant.plan.toUpperCase()}
                      </Badge>
                      <Badge variant={getStatusBadgeVariant(tenant.status)}>
                        {tenant.status === "active" ? "Actif" : 
                         tenant.status === "trial" ? "Essai" : 
                         "Suspendu"}
                      </Badge>
                    </div>

                    {/* Informations supplémentaires */}
                    {tenant.memberCount && (
                      <div className="text-sm text-muted-foreground">
                        {tenant.memberCount} membre{tenant.memberCount > 1 ? "s" : ""}
                      </div>
                    )}

                    {tenant.lastAccess && (
                      <div className="text-sm text-muted-foreground">
                        Dernière visite: {tenant.lastAccess}
                      </div>
                    )}

                    {/* Bouton d'accès */}
                    <Button className="w-full mt-4" size="sm">
                      Accéder au dashboard
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Actions supplémentaires */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-4">
            Besoin d'accès à un autre client ?
          </p>
          <div className="space-x-4">
            <Button variant="outline">
              Demander un accès
            </Button>
            <Button variant="outline" onClick={() => {
              localStorage.removeItem("authToken");
              localStorage.removeItem("currentTenantId");
              router.push("/auth/login");
            }}>
              Se déconnecter
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}