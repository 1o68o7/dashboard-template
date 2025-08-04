import {
  ShoppingBag,
  Forklift,
  Mail,
  MessageSquare,
  Calendar,
  Kanban,
  ReceiptText,
  Users,
  Lock,
  Fingerprint,
  SquareArrowUpRight,
  LayoutDashboard,
  ChartBar,
  Banknote,
  Gauge,
  GraduationCap,
  Shield,
  UserCheck,
  Activity,
  Database,
  Settings,
  FileText,
  AlertTriangle,
  Monitor,
  Key,
  Building,
  UserPlus,
  CreditCard,
  Bell,
  type LucideIcon,
} from "lucide-react";

export interface NavSubItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  comingSoon?: boolean;
  newTab?: boolean;
  isNew?: boolean;
}

export interface NavMainItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  subItems?: NavSubItem[];
  comingSoon?: boolean;
  newTab?: boolean;
  isNew?: boolean;
}

export interface NavGroup {
  id: number;
  label?: string;
  items: NavMainItem[];
}

export const sidebarItems: NavGroup[] = [
  {
    id: 1,
    label: "Dashboards",
    items: [
      {
        title: "Default",
        url: "/dashboard/default",
        icon: LayoutDashboard,
      },
      {
        title: "CRM",
        url: "/dashboard/crm",
        icon: ChartBar,
      },
      {
        title: "Finance",
        url: "/dashboard/finance",
        icon: Banknote,
      },
      {
        title: "Analytics",
        url: "/dashboard/analytics",
        icon: Gauge,
        comingSoon: true,
      },
      {
        title: "E-commerce",
        url: "/dashboard/e-commerce",
        icon: ShoppingBag,
        comingSoon: true,
      },
      {
        title: "Academy",
        url: "/dashboard/academy",
        icon: GraduationCap,
        comingSoon: true,
      },
      {
        title: "Logistics",
        url: "/dashboard/logistics",
        icon: Forklift,
        comingSoon: true,
      },
    ],
  },
  {
    id: 2,
    label: "🔐 Superadmin",
    items: [
      {
        title: "Dashboard Général",
        url: "/superadmin/dashboard",
        icon: Shield,
      },
      {
        title: "Utilisateurs & Sessions",
        url: "/superadmin/users",
        icon: Users,
      },
      {
        title: "Historique Connexions",
        url: "/superadmin/connections",
        icon: Activity,
      },
      {
        title: "Licences & Plans",
        url: "/superadmin/licenses",
        icon: CreditCard,
      },
      {
        title: "Logs Collectés",
        url: "/superadmin/logs",
        icon: Database,
      },
      {
        title: "Surveillance Sécurité",
        url: "/superadmin/security",
        icon: AlertTriangle,
      },
      {
        title: "Monitoring Infra",
        url: "/superadmin/monitoring",
        icon: Monitor,
      },
      {
        title: "API Keys & Webhooks",
        url: "/superadmin/api-keys",
        icon: Key,
      },
      {
        title: "Logs Système",
        url: "/superadmin/system-logs",
        icon: FileText,
      },
    ],
  },
  {
    id: 3,
    label: "👤 Utilisateur",
    items: [
      {
        title: "Dashboard Principal",
        url: "/user/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Profil & Compte",
        url: "/user/profile",
        icon: UserCheck,
        subItems: [
          { title: "Informations Personnelles", url: "/user/profile/personal" },
          { title: "Plan & Consommation", url: "/user/profile/plan" },
          { title: "Facturation", url: "/user/profile/billing" },
          { title: "Préférences", url: "/user/profile/preferences" },
        ],
      },
      {
        title: "Configuration Sites",
        url: "/user/sites",
        icon: Settings,
      },
      {
        title: "Suivi des Flux",
        url: "/user/logs",
        icon: Activity,
      },
      {
        title: "Alertes & Notifications",
        url: "/user/alerts",
        icon: Bell,
      },
      {
        title: "Logs Bruts",
        url: "/user/raw-logs",
        icon: Database,
      },
    ],
  },
  {
    id: 4,
    label: "🏢 Agence",
    items: [
      {
        title: "Gestion Équipe",
        url: "/agency/team",
        icon: UserPlus,
      },
      {
        title: "Vue Consolidée",
        url: "/agency/consolidated",
        icon: Building,
      },
      {
        title: "Switch Client/Site",
        url: "/agency/switch",
        icon: SquareArrowUpRight,
      },
    ],
  },
  {
    id: 5,
    label: "Pages",
    items: [
      {
        title: "Email",
        url: "/mail",
        icon: Mail,
        comingSoon: true,
      },
      {
        title: "Chat",
        url: "/chat",
        icon: MessageSquare,
        comingSoon: true,
      },
      {
        title: "Calendar",
        url: "/calendar",
        icon: Calendar,
        comingSoon: true,
      },
      {
        title: "Kanban",
        url: "/kanban",
        icon: Kanban,
        comingSoon: true,
      },
      {
        title: "Invoice",
        url: "/invoice",
        icon: ReceiptText,
        comingSoon: true,
      },
      {
        title: "Users",
        url: "/users",
        icon: Users,
        comingSoon: true,
      },
      {
        title: "Roles",
        url: "/roles",
        icon: Lock,
        comingSoon: true,
      },
      {
        title: "Authentication",
        url: "/auth",
        icon: Fingerprint,
        subItems: [
          { title: "Login v1", url: "/auth/v1/login", newTab: true },
          { title: "Login v2", url: "/auth/v2/login", newTab: true },
          { title: "Register v1", url: "/auth/v1/register", newTab: true },
          { title: "Register v2", url: "/auth/v2/register", newTab: true },
        ],
      },
    ],
  },
  {
    id: 6,
    label: "Misc",
    items: [
      {
        title: "Others",
        url: "/others",
        icon: SquareArrowUpRight,
        comingSoon: true,
      },
    ],
  },
];
