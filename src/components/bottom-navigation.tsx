'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: '📊',
      ariaLabel: 'Navigate to dashboard'
    },
    {
      id: 'transactions',
      label: 'Transactions',
      icon: '📝',
      ariaLabel: 'Navigate to transactions'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: '⚙️',
      ariaLabel: 'Navigate to settings'
    }
  ];

  return (
    <nav 
      className="bottom-navigation-container" 
      role="navigation" 
      aria-label="Main navigation"
      data-testid="bottom-navigation"
    >
      <div className="bottom-navigation-content">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            id={`bottom-nav-${tab.id}-button`}
            data-testid={`bottom-nav-${tab.id}-button`}
            variant="ghost"
            size="sm"
            onClick={() => onTabChange(tab.id)}
            aria-label={tab.ariaLabel}
            aria-pressed={activeTab === tab.id}
            className={cn(
              "bottom-navigation-item",
              activeTab === tab.id
                ? "bottom-navigation-item-active"
                : "bottom-navigation-item-inactive"
            )}
          >
            <span className="bottom-navigation-icon" aria-hidden="true">{tab.icon}</span>
            <span className="bottom-navigation-label">{tab.label}</span>
          </Button>
        ))}
      </div>
    </nav>
  );
} 