'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TransactionList } from './transaction-list';
import { Transaction } from '@/lib/database';

interface TransactionsPageProps {
  onTransactionUpdate: (id: number, transaction: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => void;
  onTransactionDelete: (id: number) => void;
}

export function TransactionsPage({ onTransactionUpdate, onTransactionDelete }: TransactionsPageProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchTransactions = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      const response = await fetch('/api/transactions');
      if (response.ok) {
        const data = await response.json();
        setTransactions(data.transactions);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Pull-to-refresh functionality
  useEffect(() => {
    let startY = 0;
    let currentY = 0;
    let isPulling = false;

    const handleTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      isPulling = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      currentY = e.touches[0].clientY;
      const deltaY = currentY - startY;
      
      // Only trigger pull-to-refresh if user is at the top of the page and pulling down
      if (window.scrollY === 0 && deltaY > 50 && !isPulling) {
        isPulling = true;
        fetchTransactions(true);
      }
    };

    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchmove', handleTouchMove);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  if (isLoading) {
    return (
      <main className="transactions-page-loading" aria-label="Loading transactions">
        <section className="transactions-page-loading-content">
          <div className="transactions-page-loading-placeholder">
            <div className="transactions-page-loading-icon" aria-hidden="true">📝</div>
            <p className="transactions-page-loading-text">Loading transactions...</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="transactions-page-container" aria-label="All transactions">
      <section className="transactions-page-content">
        {/* Page Header */}
        <article className="transactions-page-header">
          <Card className="transactions-page-header-card">
            <CardHeader className="transactions-page-header-card-header">
              <CardTitle className="transactions-page-header-card-title">
                <span className="transactions-page-header-title-text">All Transactions</span>
                {isRefreshing && (
                  <span className="transactions-page-refresh-indicator" aria-live="polite">
                    Refreshing...
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="transactions-page-header-card-content">
              <p className="transactions-page-header-description">
                Pull down to refresh • {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
              </p>
            </CardContent>
          </Card>
        </article>

        {/* Transactions List */}
        <section className="transactions-page-list-section">
          <TransactionList
            transactions={transactions}
            onTransactionUpdate={onTransactionUpdate}
            onTransactionDelete={onTransactionDelete}
          />
        </section>
      </section>
    </main>
  );
} 