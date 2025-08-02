'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Transaction } from '@/lib/database';
import { format } from 'date-fns';
import { TransactionForm } from './transaction-form';
import { cn } from '@/lib/utils';

interface TransactionListProps {
  transactions: Transaction[];
  onTransactionUpdate: (id: number, transaction: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => void;
  onTransactionDelete: (id: number) => void;
}

export function TransactionList({ 
  transactions, 
  onTransactionUpdate, 
  onTransactionDelete 
}: TransactionListProps) {
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'MMM dd, yyyy');
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      onTransactionDelete(id);
    }
  };

  const handleFormSubmit = (transactionData: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => {
    if (editingTransaction?.id) {
      onTransactionUpdate(editingTransaction.id, transactionData);
    }
    setEditingTransaction(null);
  };

  const handleFormCancel = () => {
    setEditingTransaction(null);
  };

  if (transactions.length === 0) {
    return (
      <Card className="transaction-list-empty-container">
        <CardContent className="transaction-list-empty-content">
          <div className="transaction-list-empty-placeholder">
            <div className="transaction-list-empty-icon" aria-hidden="true">📊</div>
            <h3 className="transaction-list-empty-title">No transactions yet</h3>
            <p className="transaction-list-empty-description">
              Start tracking your finances by adding your first transaction
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="transaction-list-container" aria-label="Transaction list">
      <div className="transaction-list-items">
        {transactions.map((transaction) => (
          <Card 
            key={transaction.id} 
            className="transaction-list-item"
            data-testid={`transaction-item-${transaction.id}`}
          >
            <CardContent className="transaction-list-item-content">
              <div className="transaction-list-item-main">
                <div className="transaction-list-item-header">
                  <Badge 
                    variant="secondary" 
                    className={cn(
                      "transaction-list-item-type",
                      transaction.type === 'income' 
                        ? "transaction-list-item-type-income" 
                        : "transaction-list-item-type-expense"
                    )}
                  >
                    {transaction.type === 'income' ? 'Income' : 'Expense'}
                  </Badge>
                  <time 
                    className="transaction-list-item-date"
                    dateTime={transaction.date}
                  >
                    {formatDate(transaction.date)}
                  </time>
                </div>
                
                <div className="transaction-list-item-details">
                  <p className="transaction-list-item-amount">
                    {formatCurrency(transaction.amount)}
                  </p>
                  {transaction.description && (
                    <p className="transaction-list-item-description">
                      {transaction.description}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="transaction-list-item-actions">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(transaction)}
                  className="transaction-list-item-edit-button"
                  data-testid={`transaction-edit-button-${transaction.id}`}
                  aria-label={`Edit transaction ${transaction.description || formatCurrency(transaction.amount)}`}
                >
                  ✏️
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(transaction.id!)}
                  className="transaction-list-item-delete-button"
                  data-testid={`transaction-delete-button-${transaction.id}`}
                  aria-label={`Delete transaction ${transaction.description || formatCurrency(transaction.amount)}`}
                >
                  🗑️
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <TransactionForm
        transaction={editingTransaction || undefined}
        onSubmit={handleFormSubmit}
        onCancel={handleFormCancel}
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
      />
    </section>
  );
} 