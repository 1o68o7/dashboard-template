"use client";

import { useState } from "react";
import { Building2, Check, ChevronsUpDown, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { useTenant } from "@/contexts/tenant-context";

export function TenantSwitcher() {
  const [open, setOpen] = useState(false);
  const { tenantContext, switchTenant, loading } = useTenant();

  if (!tenantContext) {
    return null;
  }

  const { currentTenant, availableTenants } = tenantContext;

  const handleTenantSwitch = async (tenantId: string) => {
    if (tenantId === currentTenant.id) {
      setOpen(false);
      return;
    }

    try {
      await switchTenant(tenantId);
      setOpen(false);
    } catch (error) {
      console.error('Erreur lors du changement de tenant:', error);
      // Afficher une notification d'erreur
    }
  };

  const getPlanBadgeVariant = (plan: string) => {
    switch (plan) {
      case "enterprise":
        return "default";
      case "pro": 
        return "secondary";
      case "free":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label="Sélectionner un client"
          className="w-full justify-between"
          disabled={loading}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Building2 className="h-4 w-4 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="truncate text-sm font-medium">
                {currentTenant.name}
              </div>
              <div className="flex items-center gap-1">
                <Badge variant={getPlanBadgeVariant(currentTenant.plan)} className="text-xs">
                  {currentTenant.plan}
                </Badge>
                {currentTenant.status === "trial" && (
                  <Badge variant="outline" className="text-xs">
                    Essai
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput placeholder="Rechercher un client..." />
          <CommandList>
            <CommandEmpty>Aucun client trouvé.</CommandEmpty>
            <CommandGroup heading="Clients disponibles">
              {availableTenants.map((tenant) => (
                <CommandItem
                  key={tenant.id}
                  value={tenant.id}
                  onSelect={() => handleTenantSwitch(tenant.id)}
                  className="text-sm"
                >
                  <div className="flex items-center gap-2 w-full">
                    <Building2 className="h-4 w-4" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="truncate font-medium">{tenant.name}</span>
                        {tenant.id === currentTenant.id && (
                          <Check className="h-4 w-4" />
                        )}
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant={getPlanBadgeVariant(tenant.plan)} className="text-xs">
                          {tenant.plan}
                        </Badge>
                        {tenant.status === "trial" && (
                          <Badge variant="outline" className="text-xs">
                            Essai
                          </Badge>
                        )}
                        {tenant.status === "suspended" && (
                          <Badge variant="destructive" className="text-xs">
                            Suspendu
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup>
              <CommandItem
                onSelect={() => {
                  setOpen(false);
                  // Rediriger vers la création d'un nouveau tenant
                  window.location.href = "/create-tenant";
                }}
                className="text-sm"
              >
                <Plus className="mr-2 h-4 w-4" />
                Créer un nouveau client
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}