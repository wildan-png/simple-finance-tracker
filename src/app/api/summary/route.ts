import { NextRequest, NextResponse } from 'next/server';
import { transactionQueries } from '@/lib/database';

// GET /api/summary - Get financial summary
export async function GET(request: NextRequest) {
  try {
    // Get current month summary
    const currentMonthSummary = transactionQueries.getCurrentMonthSummary.all();
    
    // Calculate totals
    const incomeTotal = currentMonthSummary.find(row => row.type === 'income')?.total || 0;
    const expenseTotal = currentMonthSummary.find(row => row.type === 'expense')?.total || 0;
    const balance = incomeTotal - expenseTotal;

    // Get recent transactions (last 5)
    const recentTransactions = transactionQueries.getAll.all().slice(0, 5);

    const summary = {
      currentMonth: {
        income: incomeTotal,
        expenses: expenseTotal,
        balance: balance
      },
      recentTransactions
    };

    return NextResponse.json(summary);
  } catch (error) {
    console.error('Error fetching summary:', error);
    return NextResponse.json(
      { error: 'Failed to fetch summary' },
      { status: 500 }
    );
  }
} 