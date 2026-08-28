import React, { useState } from 'react';
import { Settings, MapPin, CreditCard, Bell } from 'lucide-react';
import { GeneralSettings } from '../../components/common/admin/settings/GeneralSettings';
import { ShippingSettings } from '../../components/common/admin/settings/ShippingSettings';
import { PaymentSettings } from '../../components/common/admin/settings/PaymentSettings';
import { NotificationSettings } from '../../components/common/admin/settings/NotificationSettings';

type SettingsTab = 'general' | 'shipping' | 'payments' | 'notifications';

export const AdminSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Settings, description: 'Store details and contact info' },
    { id: 'shipping', label: 'Shipping', icon: MapPin, description: 'Delivery zones and rates' },
    { id: 'payments', label: 'Payments', icon: CreditCard, description: 'Accepted payment methods' },
    { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Email and SMS alerts' },
  ] as const;

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return <GeneralSettings />;
      case 'shipping':
        return <ShippingSettings />;
      case 'payments':
        return <PaymentSettings />;
      case 'notifications':
        return <NotificationSettings />;
      default:
        return <GeneralSettings />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold text-[#111827] tracking-wide">
          Store Settings
        </h1>
        <p className="text-xs text-[#6B7280] mt-1">
          Manage your store's configuration, shipping, and payment methods.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Vertical Sidebar Navigation */}
        <div className="w-full md:w-64 shrink-0">
          <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-start gap-3 p-3 rounded-xl transition-all text-left shrink-0 md:shrink border ${
                    isActive 
                      ? 'bg-white border-[#E5E7EB] shadow-sm ring-1 ring-[#C8A97E]/20' 
                      : 'border-transparent hover:bg-gray-50'
                  }`}
                >
                  <div className={`mt-0.5 ${isActive ? 'text-[#C8A97E]' : 'text-[#6B7280]'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`block text-sm font-bold ${isActive ? 'text-[#111827]' : 'text-[#4B5563]'}`}>
                      {tab.label}
                    </span>
                    <span className="hidden md:block text-[10px] text-[#6B7280] mt-0.5">
                      {tab.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};
