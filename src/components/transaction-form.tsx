'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Transaction } from '@/lib/database';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface TransactionFormProps {
  transaction?: Transaction;
  onSubmit: (transaction: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => void;
  onCancel?: () => void;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TransactionForm({ 
  transaction, 
  onSubmit, 
  onCancel, 
  isOpen, 
  onOpenChange 
}: TransactionFormProps) {
  const [formData, setFormData] = useState({
    amount: transaction?.amount?.toString() || '',
    type: transaction?.type || 'expense',
    date: transaction?.date || format(new Date(), 'yyyy-MM-dd'),
    description: transaction?.description || ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Update form data when transaction prop changes
  useEffect(() => {
    if (transaction) {
      setFormData({
        amount: transaction.amount?.toString() || '',
        type: transaction.type || 'expense',
        date: transaction.date || format(new Date(), 'yyyy-MM-dd'),
        description: transaction.description || ''
      });
    } else {
      setFormData({
        amount: '',
        type: 'expense',
        date: format(new Date(), 'yyyy-MM-dd'),
        description: ''
      });
    }
  }, [transaction, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!formData.type) {
      newErrors.type = 'Please select a transaction type';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('TransactionForm: Form submitted with data:', formData);
    
    if (!validateForm()) {
      console.log('TransactionForm: Form validation failed');
      return;
    }

    const transactionData = {
      amount: parseFloat(formData.amount),
      type: formData.type as 'income' | 'expense',
      date: formData.date,
      description: formData.description
    };

    console.log('TransactionForm: Calling onSubmit with:', transactionData);
    onSubmit(transactionData);
    
    // Reset form if not editing
    if (!transaction) {
      setFormData({
        amount: '',
        type: 'expense',
        date: format(new Date(), 'yyyy-MM-dd'),
        description: ''
      });
    }
    
    onOpenChange(false);
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent 
        className="transaction-form-dialog"
        data-testid="transaction-form-dialog"
        aria-describedby="transaction-form-description"
      >
        <DialogHeader>
          <DialogTitle className="transaction-form-dialog-title">
            {transaction ? 'Edit Transaction' : 'Add Transaction'}
          </DialogTitle>
          <DialogDescription id="transaction-form-description">
            {transaction ? 'Update the details of your transaction.' : 'Add a new income or expense transaction to your financial records.'}
          </DialogDescription>
        </DialogHeader>
        
        <form 
          onSubmit={handleSubmit} 
          className="transaction-form-container"
          data-testid="transaction-form"
        >
          {/* Amount Field */}
          <fieldset className="transaction-form-fieldset">
            <Label 
              htmlFor="transaction-amount-input"
              className="transaction-form-label"
            >
              Amount
            </Label>
            <Input
              id="transaction-amount-input"
              data-testid="transaction-amount-input"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className={cn(
                "transaction-form-input",
                errors.amount ? "transaction-form-input-error" : ""
              )}
              aria-invalid={!!errors.amount}
              aria-describedby={errors.amount ? "amount-error" : undefined}
            />
            {errors.amount && (
              <p 
                id="amount-error"
                className="transaction-form-error-message" 
                role="alert"
              >
                {errors.amount}
              </p>
            )}
          </fieldset>

          {/* Type Field */}
          <fieldset className="transaction-form-fieldset">
            <Label 
              htmlFor="transaction-type-select"
              className="transaction-form-label"
            >
              Type
            </Label>
            <Select
              value={formData.type}
              onValueChange={(value) => setFormData({ ...formData, type: value as 'income' | 'expense' })}
            >
              <SelectTrigger 
                id="transaction-type-select"
                data-testid="transaction-type-select"
                className={cn(
                  "transaction-form-select",
                  errors.type ? "transaction-form-select-error" : ""
                )}
                aria-invalid={!!errors.type}
                aria-describedby={errors.type ? "type-error" : undefined}
              >
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            {errors.type && (
              <p 
                id="type-error"
                className="transaction-form-error-message" 
                role="alert"
              >
                {errors.type}
              </p>
            )}
          </fieldset>

          {/* Date Field */}
          <fieldset className="transaction-form-fieldset">
            <Label 
              htmlFor="transaction-date-input"
              className="transaction-form-label"
            >
              Date
            </Label>
            <Input
              id="transaction-date-input"
              data-testid="transaction-date-input"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className={cn(
                "transaction-form-input",
                errors.date ? "transaction-form-input-error" : ""
              )}
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? "date-error" : undefined}
            />
            {errors.date && (
              <p 
                id="date-error"
                className="transaction-form-error-message" 
                role="alert"
              >
                {errors.date}
              </p>
            )}
          </fieldset>

          {/* Description Field */}
          <fieldset className="transaction-form-fieldset">
            <Label 
              htmlFor="transaction-description-input"
              className="transaction-form-label"
            >
              Description (Optional)
            </Label>
            <Textarea
              id="transaction-description-input"
              data-testid="transaction-description-input"
              placeholder="Enter description..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="transaction-form-textarea"
            />
          </fieldset>

          {/* Form Actions */}
          <div className="transaction-form-actions">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="transaction-form-cancel-button"
              data-testid="transaction-form-cancel-button"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="transaction-form-submit-button"
              data-testid="transaction-form-submit-button"
            >
              {transaction ? 'Update' : 'Add'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
} 