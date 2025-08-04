"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Tenant, TenantUser, TenantContext } from "@/types/tenant";

interface TenantProviderProps {
  children: ReactNode;
  initialTenant?: Tenant;
  initialUser?: TenantUser;
}

const TenantContextProvider = createContext<{
  tenantContext: TenantContext | null;
  switchTenant: (tenantId: string) => Promise<void>;
  refreshContext: () => Promise<void>;
  loading: boolean;
} | null>(null);

export function TenantProvider({ children, initialTenant, initialUser }: TenantProviderProps) {
  const [tenantContext, setTenantContext] = useState<TenantContext | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialisation du contexte
  useEffect(() => {
    if (initialTenant && initialUser) {
      setTenantContext({
        currentTenant: initialTenant,
        currentUser: initialUser,
        availableTenants: [initialTenant], // À remplir avec les tenants accessibles
        permissions: [], // À remplir avec les permissions calculées
      });
      setLoading(false);
    } else {
      // Charger le contexte depuis l'API ou localStorage
      loadTenantContext();
    }
  }, [initialTenant, initialUser]);

  const loadTenantContext = async () => {
    try {
      setLoading(true);
      
      // 1. Récupérer le tenant ID depuis l'URL, localStorage ou cookies
      const tenantId = getTenantIdFromUrl() || localStorage.getItem('currentTenantId');
      
      if (!tenantId) {
        // Rediriger vers la sélection de tenant ou page d'accueil
        window.location.href = '/select-tenant';
        return;
      }

      // 2. Appeler l'API pour récupérer le contexte
      const response = await fetch(`/api/tenant/${tenantId}/context`);
      const context = await response.json();
      
      setTenantContext(context);
    } catch (error) {
      console.error('Erreur lors du chargement du contexte tenant:', error);
      // Gérer l'erreur (redirection, toast, etc.)
    } finally {
      setLoading(false);
    }
  };

  const switchTenant = async (tenantId: string) => {
    try {
      setLoading(true);
      
      // 1. Appeler l'API pour switcher
      const response = await fetch(`/api/tenant/${tenantId}/switch`, {
        method: 'POST'
      });
      
      if (!response.ok) {
        throw new Error('Impossible de changer de tenant');
      }
      
      const newContext = await response.json();
      
      // 2. Mettre à jour le contexte
      setTenantContext(newContext);
      
      // 3. Sauvegarder le tenant courant
      localStorage.setItem('currentTenantId', tenantId);
      
      // 4. Rediriger vers le dashboard du nouveau tenant
      window.location.href = `/tenant/${tenantId}/dashboard`;
      
    } catch (error) {
      console.error('Erreur lors du changement de tenant:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const refreshContext = async () => {
    if (tenantContext?.currentTenant.id) {
      await loadTenantContext();
    }
  };

  return (
    <TenantContextProvider.Provider value={{
      tenantContext,
      switchTenant,
      refreshContext,
      loading
    }}>
      {children}
    </TenantContextProvider.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContextProvider);
  if (!context) {
    throw new Error('useTenant doit être utilisé à l\'intérieur d\'un TenantProvider');
  }
  return context;
}

// Utilitaires
function getTenantIdFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  
  // Méthode 1: Sous-domaine (ex: tenant1.monapp.com)
  const subdomain = window.location.hostname.split('.')[0];
  if (subdomain && subdomain !== 'www' && subdomain !== 'localhost') {
    return subdomain;
  }
  
  // Méthode 2: Path-based (ex: /tenant/tenant1/dashboard)
  const pathMatch = window.location.pathname.match(/^\/tenant\/([^\/]+)/);
  if (pathMatch) {
    return pathMatch[1];
  }
  
  return null;
}

// Hook pour vérifier les permissions
export function useTenantPermissions() {
  const { tenantContext } = useTenant();
  
  const hasPermission = (permission: string): boolean => {
    return tenantContext?.permissions.includes(permission) ?? false;
  };
  
  const hasAnyPermission = (permissions: string[]): boolean => {
    return permissions.some(permission => hasPermission(permission));
  };
  
  const hasAllPermissions = (permissions: string[]): boolean => {
    return permissions.every(permission => hasPermission(permission));
  };
  
  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    permissions: tenantContext?.permissions ?? []
  };
}