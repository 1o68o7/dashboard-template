import { Suspense } from "react";
import { PersonalInfoForm } from "./_components/personal-info-form";
import { SecuritySettings } from "./_components/security-settings";
import { AccountActions } from "./_components/account-actions";

export default function PersonalProfilePage() {
  return (
    <div className="@container/main flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Personal Information */}
        <div className="lg:col-span-2">
          <Suspense fallback={<div>Chargement des informations...</div>}>
            <PersonalInfoForm />
          </Suspense>
        </div>

        {/* Account Actions */}
        <div>
          <AccountActions />
        </div>
      </div>

      {/* Security Settings */}
      <Suspense fallback={<div>Chargement des paramètres de sécurité...</div>}>
        <SecuritySettings />
      </Suspense>
    </div>
  );
}