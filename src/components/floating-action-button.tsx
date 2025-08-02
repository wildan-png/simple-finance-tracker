'use client';

import { Button } from '@/components/ui/button';
import { TransactionForm } from './transaction-form';
import { useState } from 'react';
import { Transaction } from '@/lib/database';

interface FloatingActionButtonProps {
  onTransactionAdd: (transaction: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => void;
}

export function FloatingActionButton({ onTransactionAdd }: FloatingActionButtonProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleFormSubmit = (transactionData: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => {
    console.log('FloatingActionButton: Form submitted with data:', transactionData);
    onTransactionAdd(transactionData);
  };

  const handleButtonClick = () => {
    console.log('FloatingActionButton: Button clicked, opening form');
    setIsFormOpen(true);
  };

  return (
    <>
      <Button
        id="floating-action-button"
        data-testid="floating-action-button"
        onClick={handleButtonClick}
        className="floating-action-button"
        size="lg"
        aria-label="Add new transaction"
        aria-describedby="floating-action-description"
      >
        <span className="floating-action-icon text-white" aria-hidden="true">+</span>
        <span id="floating-action-description" className="sr-only">Add new transaction</span>
      </Button>

      <TransactionForm
        onSubmit={handleFormSubmit}
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
      />
    </>
  );
} 