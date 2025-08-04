export type UserRole = 
  | "superadmin"
  | "admin-system"
  | "admin-security"
  | "manager-agency"
  | "user-standard";

export interface Permission {
  id: string;
  name: string;
  description: string;
  category: "dashboard" | "users" | "security" | "billing" | "logs" | "profile";
}

export interface RolePermissions {
  role: UserRole;
  permissions: Permission["id"][];
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  organizationId?: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Organization {
  id: string;
  name: string;
  plan: "free" | "pro" | "agency" | "enterprise";
  ownerId: string;
  members: User[];
  createdAt: Date;
  updatedAt: Date;
}

// Permissions définies selon la matrice fournie
export const PERMISSIONS: Permission[] = [
  // Dashboard
  { id: "dashboard.global.view", name: "Voir dashboard global", description: "Accès au tableau de bord global", category: "dashboard" },
  { id: "dashboard.user.view", name: "Voir dashboard utilisateur", description: "Accès au tableau de bord utilisateur", category: "dashboard" },
  
  // Utilisateurs
  { id: "users.view", name: "Voir utilisateurs", description: "Consulter la liste des utilisateurs", category: "users" },
  { id: "users.manage", name: "Gérer utilisateurs", description: "Créer, modifier, supprimer des utilisateurs", category: "users" },
  { id: "users.sessions.view", name: "Voir sessions", description: "Consulter les sessions utilisateurs", category: "users" },
  
  // Sécurité
  { id: "security.monitoring", name: "Surveillance sécurité", description: "Accès au monitoring de sécurité", category: "security" },
  { id: "security.logs.view", name: "Voir logs sécurité", description: "Consulter les logs de sécurité", category: "security" },
  { id: "security.api-keys", name: "Gérer API Keys", description: "Gestion des clés API et webhooks", category: "security" },
  
  // Facturation
  { id: "billing.global.view", name: "Voir facturation globale", description: "Accès à la facturation de tous les utilisateurs", category: "billing" },
  { id: "billing.personal.view", name: "Voir facturation personnelle", description: "Accès à sa propre facturation", category: "billing" },
  
  // Logs
  { id: "logs.global.view", name: "Voir logs globaux", description: "Accès aux logs de tous les utilisateurs", category: "logs" },
  { id: "logs.personal.view", name: "Voir logs personnels", description: "Accès à ses propres logs", category: "logs" },
  { id: "logs.config", name: "Configurer logs", description: "Configuration de la collecte de logs", category: "logs" },
  
  // Profil
  { id: "profile.view", name: "Voir profil", description: "Consulter son profil", category: "profile" },
  { id: "profile.edit", name: "Modifier profil", description: "Modifier son profil et préférences", category: "profile" },
];

// Matrice des permissions par rôle
export const ROLE_PERMISSIONS: RolePermissions[] = [
  {
    role: "superadmin",
    permissions: [
      "dashboard.global.view",
      "dashboard.user.view",
      "users.view",
      "users.manage",
      "users.sessions.view",
      "security.monitoring",
      "security.logs.view",
      "security.api-keys",
      "billing.global.view",
      "billing.personal.view",
      "logs.global.view",
      "logs.personal.view",
      "logs.config",
      "profile.view",
      "profile.edit",
    ],
  },
  {
    role: "admin-system",
    permissions: [
      "dashboard.global.view",
      "dashboard.user.view",
      "users.view",
      "users.sessions.view",
      "security.logs.view",
      "security.api-keys",
      "billing.personal.view",
      "logs.global.view",
      "logs.personal.view",
      "logs.config",
      "profile.view",
      "profile.edit",
    ],
  },
  {
    role: "admin-security",
    permissions: [
      "dashboard.user.view",
      "security.monitoring",
      "security.logs.view",
      "billing.personal.view",
      "logs.personal.view",
      "logs.config",
      "profile.view",
      "profile.edit",
    ],
  },
  {
    role: "manager-agency",
    permissions: [
      "dashboard.user.view",
      "users.view", // Pour son équipe uniquement
      "billing.personal.view",
      "logs.personal.view",
      "logs.config",
      "profile.view",
      "profile.edit",
    ],
  },
  {
    role: "user-standard",
    permissions: [
      "dashboard.user.view",
      "billing.personal.view",
      "logs.personal.view",
      "profile.view",
      "profile.edit",
    ],
  },
];

export function hasPermission(userRole: UserRole, permissionId: string): boolean {
  const rolePermissions = ROLE_PERMISSIONS.find(rp => rp.role === userRole);
  return rolePermissions?.permissions.includes(permissionId) ?? false;
}

export function getUserPermissions(userRole: UserRole): Permission[] {
  const rolePermissions = ROLE_PERMISSIONS.find(rp => rp.role === userRole);
  if (!rolePermissions) return [];
  
  return PERMISSIONS.filter(permission => 
    rolePermissions.permissions.includes(permission.id)
  );
}