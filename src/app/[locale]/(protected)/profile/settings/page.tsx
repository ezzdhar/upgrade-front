"use client";

import React, { useState } from "react";
import { ProfileSettingsHero } from "@/features/profile/components/ProfileSettingsHero";
import {
  GeneralSettingsForm,
  EmailSettingsForm,
  PasswordSettingsForm,
} from "@/features/profile/components/SettingsForms";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  const renderForm = () => {
    switch (activeTab) {
      case "general":
        return <GeneralSettingsForm />;
      case "email":
        return <EmailSettingsForm />;
      case "password":
        return <PasswordSettingsForm />;
      default:
        return <GeneralSettingsForm />;
    }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Settings Hero & Tabs */}
      <ProfileSettingsHero activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Settings Form Container */}
      <div className="container mx-auto px-4 md:px-6">{renderForm()}</div>
    </main>
  );
}
