export interface Tenant {
  id: string;
  name: string;
  domain?: string;
  subdomain?: string;
  plan: "free" | "pro" | "enterprise";
  status: "active" | "suspended" | "trial";
  createdAt: Date;
  updatedAt: Date;
  settings: TenantSettings;
  limits: TenantLimits;
}

export interface TenantSettings {
  timezone: string;
  dateFormat: string;
  currency: string;
  logo?: string;
  primaryColor?: string;
  customDomain?: string;
  ssoEnabled: boolean;
  apiKeysEnabled: boolean;
}

export interface TenantLimits {
  maxUsers: number;
  maxLogSources: number;
  monthlyLogLimit: number;
  retentionDays: number;
  apiCallsPerDay: number;
  storageGB: number;
}

export interface TenantUser {
  id: string;
  tenantId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: TenantUserRole;
  permissions: string[];
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  invitedBy?: string;
}

export type TenantUserRole = 
  | "tenant-owner"        // Propriétaire du tenant (accès total)
  | "tenant-admin"        // Admin du tenant (gestion users + config)
  | "tenant-manager"      // Manager (lecture + quelques actions)
  | "tenant-viewer"       // Consultation uniquement
  | "tenant-developer";   // Accès API + logs techniques

export interface TenantContext {
  currentTenant: Tenant;
  currentUser: TenantUser;
  availableTenants: Tenant[]; // Pour les users multi-tenants
  permissions: string[];
}

// Permissions spécifiques au multi-tenant
export const TENANT_PERMISSIONS = {
  // Gestion du tenant
  TENANT_VIEW: "tenant.view",
  TENANT_EDIT: "tenant.edit",
  TENANT_DELETE: "tenant.delete",
  
  // Gestion des utilisateurs du tenant
  TENANT_USERS_VIEW: "tenant.users.view",
  TENANT_USERS_INVITE: "tenant.users.invite", 
  TENANT_USERS_EDIT: "tenant.users.edit",
  TENANT_USERS_DELETE: "tenant.users.delete",
  
  // Gestion des logs
  TENANT_LOGS_VIEW: "tenant.logs.view",
  TENANT_LOGS_EXPORT: "tenant.logs.export",
  TENANT_LOGS_DELETE: "tenant.logs.delete",
  
  // Configuration
  TENANT_CONFIG_VIEW: "tenant.config.view",
  TENANT_CONFIG_EDIT: "tenant.config.edit",
  TENANT_SOURCES_MANAGE: "tenant.sources.manage",
  
  // Facturation
  TENANT_BILLING_VIEW: "tenant.billing.view",
  TENANT_BILLING_EDIT: "tenant.billing.edit",
  
  // API
  TENANT_API_KEYS: "tenant.api.keys",
  TENANT_WEBHOOKS: "tenant.webhooks",
} as const;

// Matrice des permissions par rôle tenant
export const TENANT_ROLE_PERMISSIONS = {
  "tenant-owner": [
    TENANT_PERMISSIONS.TENANT_VIEW,
    TENANT_PERMISSIONS.TENANT_EDIT,
    TENANT_PERMISSIONS.TENANT_DELETE,
    TENANT_PERMISSIONS.TENANT_USERS_VIEW,
    TENANT_PERMISSIONS.TENANT_USERS_INVITE,
    TENANT_PERMISSIONS.TENANT_USERS_EDIT,
    TENANT_PERMISSIONS.TENANT_USERS_DELETE,
    TENANT_PERMISSIONS.TENANT_LOGS_VIEW,
    TENANT_PERMISSIONS.TENANT_LOGS_EXPORT,
    TENANT_PERMISSIONS.TENANT_LOGS_DELETE,
    TENANT_PERMISSIONS.TENANT_CONFIG_VIEW,
    TENANT_PERMISSIONS.TENANT_CONFIG_EDIT,
    TENANT_PERMISSIONS.TENANT_SOURCES_MANAGE,
    TENANT_PERMISSIONS.TENANT_BILLING_VIEW,
    TENANT_PERMISSIONS.TENANT_BILLING_EDIT,
    TENANT_PERMISSIONS.TENANT_API_KEYS,
    TENANT_PERMISSIONS.TENANT_WEBHOOKS,
  ],
  "tenant-admin": [
    TENANT_PERMISSIONS.TENANT_VIEW,
    TENANT_PERMISSIONS.TENANT_USERS_VIEW,
    TENANT_PERMISSIONS.TENANT_USERS_INVITE,
    TENANT_PERMISSIONS.TENANT_USERS_EDIT,
    TENANT_PERMISSIONS.TENANT_LOGS_VIEW,
    TENANT_PERMISSIONS.TENANT_LOGS_EXPORT,
    TENANT_PERMISSIONS.TENANT_CONFIG_VIEW,
    TENANT_PERMISSIONS.TENANT_CONFIG_EDIT,
    TENANT_PERMISSIONS.TENANT_SOURCES_MANAGE,
    TENANT_PERMISSIONS.TENANT_API_KEYS,
  ],
  "tenant-manager": [
    TENANT_PERMISSIONS.TENANT_VIEW,
    TENANT_PERMISSIONS.TENANT_USERS_VIEW,
    TENANT_PERMISSIONS.TENANT_LOGS_VIEW,
    TENANT_PERMISSIONS.TENANT_LOGS_EXPORT,
    TENANT_PERMISSIONS.TENANT_CONFIG_VIEW,
    TENANT_PERMISSIONS.TENANT_SOURCES_MANAGE,
  ],
  "tenant-viewer": [
    TENANT_PERMISSIONS.TENANT_VIEW,
    TENANT_PERMISSIONS.TENANT_LOGS_VIEW,
    TENANT_PERMISSIONS.TENANT_CONFIG_VIEW,
  ],
  "tenant-developer": [
    TENANT_PERMISSIONS.TENANT_VIEW,
    TENANT_PERMISSIONS.TENANT_LOGS_VIEW,
    TENANT_PERMISSIONS.TENANT_LOGS_EXPORT,
    TENANT_PERMISSIONS.TENANT_CONFIG_VIEW,
    TENANT_PERMISSIONS.TENANT_API_KEYS,
    TENANT_PERMISSIONS.TENANT_WEBHOOKS,
  ],
} as const;

export function hasTenantPermission(userRole: TenantUserRole, permission: string): boolean {
  const rolePermissions = TENANT_ROLE_PERMISSIONS[userRole];
  return rolePermissions.includes(permission);
}

export function getTenantPermissions(userRole: TenantUserRole): string[] {
  return TENANT_ROLE_PERMISSIONS[userRole];
}