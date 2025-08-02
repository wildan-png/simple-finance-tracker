'use client';

import { useState, useEffect } from 'react';
import { BottomNavigation } from '@/components/bottom-navigation';
import { FloatingActionButton } from '@/components/floating-action-button';
import { DashboardPage } from '@/components/dashboard-page';
import { TransactionsPage } from '@/components/transactions-page';
import { SettingsPage } from '@/components/settings-page';
import { Transaction } from '@/lib/database';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [dashboardRefreshTrigger, setDashboardRefreshTrigger] = useState(0);

  // Fetch transactions on component mount
  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await fetch('/api/transactions');
      if (response.ok) {
        const data = await response.json();
        setTransactions(data.transactions);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const handleTransactionAdd = async (transactionData: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => {
    console.log('HomePage: handleTransactionAdd called with:', transactionData);
    try {
      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transactionData),
      });

      console.log('HomePage: API response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('HomePage: Transaction added successfully:', data);
        setTransactions(prev => [data.transaction, ...prev]);
        setDashboardRefreshTrigger(prev => prev + 1); // Trigger dashboard refresh
      } else {
        const errorData = await response.json();
        console.error('HomePage: API error:', errorData);
      }
    } catch (error) {
      console.error('HomePage: Error adding transaction:', error);
    }
  };

  const handleTransactionUpdate = async (id: number, transactionData: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transactionData),
      });

      if (response.ok) {
        const data = await response.json();
        setTransactions(prev => 
          prev.map(t => t.id === id ? data.transaction : t)
        );
        setDashboardRefreshTrigger(prev => prev + 1); // Trigger dashboard refresh
      }
    } catch (error) {
      console.error('Error updating transaction:', error);
    }
  };

  const handleTransactionDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setTransactions(prev => prev.filter(t => t.id !== id));
        setDashboardRefreshTrigger(prev => prev + 1); // Trigger dashboard refresh
      }
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardPage
            onTransactionUpdate={handleTransactionUpdate}
            onTransactionDelete={handleTransactionDelete}
            refreshTrigger={dashboardRefreshTrigger}
          />
        );
      case 'transactions':
        return (
          <TransactionsPage
            onTransactionUpdate={handleTransactionUpdate}
            onTransactionDelete={handleTransactionDelete}
          />
        );
      case 'settings':
        return <SettingsPage />;
      default:
        return (
          <main className="finance-app-welcome-page" aria-label="Welcome page">
            <section className="finance-app-welcome-content">
              <div className="finance-app-welcome-placeholder">
                <div className="finance-app-welcome-icon">📊</div>
                <p className="finance-app-welcome-text">Welcome to Simple Finance Tracker</p>
              </div>
            </section>
          </main>
        );
    }
  };

  return (
    <div className="finance-app-container" role="application" aria-label="Simple Finance Tracker">
      {/* Main Content */}
      <main className="finance-app-main-content">
        <div className="finance-app-content-wrapper">
          {renderActiveTab()}
        </div>
      </main>

      {/* Floating Action Button - Show on all tabs */}
      <FloatingActionButton onTransactionAdd={handleTransactionAdd} />

      {/* Bottom Navigation */}
      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}
