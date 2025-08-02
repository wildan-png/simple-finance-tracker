'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HalfCircleChart } from '@/components/ui/half-circle-chart';
import { TransactionList } from './transaction-list';
import { Transaction } from '@/lib/database';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface DashboardPageProps {
  onTransactionUpdate: (id: number, transaction: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => void;
  onTransactionDelete: (id: number) => void;
  refreshTrigger?: number; // Add this prop to trigger refreshes
}

interface SummaryData {
  currentMonth: {
    income: number;
    expenses: number;
    balance: number;
  };
  recentTransactions: Transaction[];
}

export function DashboardPage({ onTransactionUpdate, onTransactionDelete, refreshTrigger }: DashboardPageProps) {
  const [summaryData, setSummaryData] = useState<SummaryData>({
    currentMonth: { income: 0, expenses: 0, balance: 0 },
    recentTransactions: []
  });
  const [isLoading, setIsLoading] = useState(true);

  const fetchSummaryData = async () => {
    try {
      const response = await fetch('/api/summary');
      if (response.ok) {
        const data = await response.json();
        setSummaryData(data);
      }
    } catch (error) {
      console.error('Error fetching summary data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSummaryData();
  }, [refreshTrigger]); // Add refreshTrigger to dependency array

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (isLoading) {
    return (
      <main className="dashboard-page-loading" aria-label="Loading dashboard">
        <section className="dashboard-page-loading-content">
          <div className="dashboard-page-loading-placeholder">
            <div className="dashboard-page-loading-icon" aria-hidden="true">📊</div>
            <p className="dashboard-page-loading-text">Loading your financial data...</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard-page-container" aria-label="Financial dashboard">
      <section className="dashboard-page-content">
        {/* Chart Section */}
        <article className="dashboard-chart-section">
          <HalfCircleChart 
            income={summaryData.currentMonth.income}
            expenses={summaryData.currentMonth.expenses}
            className="dashboard-chart-component"
          />
        </article>

        {/* Summary Cards Section */}
        <section className="dashboard-summary-section" aria-label="Financial summary">
          <div className="dashboard-summary-grid">
            <Card className="dashboard-summary-card dashboard-summary-income">
              <CardHeader className="dashboard-summary-card-header">
                <CardTitle className="dashboard-summary-card-title">
                  Current Month Income
                </CardTitle>
              </CardHeader>
              <CardContent className="dashboard-summary-card-content">
                <p className="dashboard-summary-card-amount dashboard-summary-income-amount">
                  {formatCurrency(summaryData.currentMonth.income)}
                </p>
              </CardContent>
            </Card>

            <Card className="dashboard-summary-card dashboard-summary-expenses">
              <CardHeader className="dashboard-summary-card-header">
                <CardTitle className="dashboard-summary-card-title">
                  Current Month Expenses
                </CardTitle>
              </CardHeader>
              <CardContent className="dashboard-summary-card-content">
                <p className="dashboard-summary-card-amount dashboard-summary-expenses-amount">
                  {formatCurrency(summaryData.currentMonth.expenses)}
                </p>
              </CardContent>
            </Card>

            <Card className="dashboard-summary-card dashboard-summary-balance">
              <CardHeader className="dashboard-summary-card-header">
                <CardTitle className="dashboard-summary-card-title">
                  Current Balance
                </CardTitle>
              </CardHeader>
              <CardContent className="dashboard-summary-card-content">
                <p className={cn(
                  "dashboard-summary-card-amount",
                  summaryData.currentMonth.balance >= 0 
                    ? "dashboard-summary-balance-positive" 
                    : "dashboard-summary-balance-negative"
                )}>
                  {formatCurrency(summaryData.currentMonth.balance)}
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Recent Transactions Section */}
        <section className="dashboard-transactions-section" aria-label="Recent transactions">
          <Card className="dashboard-transactions-card">
            <CardHeader className="dashboard-transactions-card-header">
              <CardTitle className="dashboard-transactions-card-title">
                Recent Transactions
              </CardTitle>
            </CardHeader>
            <CardContent className="dashboard-transactions-card-content">
              <TransactionList
                transactions={summaryData.recentTransactions}
                onTransactionUpdate={onTransactionUpdate}
                onTransactionDelete={onTransactionDelete}
              />
            </CardContent>
          </Card>
        </section>
      </section>
    </main>
  );
} 