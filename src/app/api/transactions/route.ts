import { NextRequest, NextResponse } from 'next/server';
import { transactionQueries, Transaction } from '@/lib/database';

// GET /api/transactions - Get all transactions
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period');

    let transactions;
    
    if (period === 'current-month') {
      transactions = transactionQueries.getCurrentMonth.all();
    } else {
      transactions = transactionQueries.getAll.all();
    }

    return NextResponse.json({ transactions });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch transactions' },
      { status: 500 }
    );
  }
}

// POST /api/transactions - Create new transaction
export async function POST(request: NextRequest) {
  try {
    const body: Transaction = await request.json();
    
    console.log('API: Received transaction data:', body);
    
    // Validate required fields
    if (!body.amount || !body.type || !body.date) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate type
    if (!['income', 'expense'].includes(body.type)) {
      return NextResponse.json(
        { error: 'Invalid transaction type' },
        { status: 400 }
      );
    }

    // Validate and normalize date format
    let normalizedDate = body.date;
    if (body.date) {
      // Ensure date is in YYYY-MM-DD format
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(body.date)) {
        console.error('API: Invalid date format received:', body.date);
        return NextResponse.json(
          { error: 'Invalid date format. Expected YYYY-MM-DD' },
          { status: 400 }
        );
      }
      
      // Validate that it's a real date
      const dateObj = new Date(body.date);
      if (isNaN(dateObj.getTime())) {
        console.error('API: Invalid date value:', body.date);
        return NextResponse.json(
          { error: 'Invalid date value' },
          { status: 400 }
        );
      }
      
      normalizedDate = body.date; // Already in correct format
    }

    console.log('API: Inserting transaction with normalized date:', normalizedDate);

    // Insert transaction
    const result = transactionQueries.insert.run(
      body.amount,
      body.type,
      normalizedDate,
      body.description || null
    );

    // Get the inserted transaction
    const newTransaction = transactionQueries.getById.get(result.lastInsertRowid);

    console.log('API: Successfully created transaction:', newTransaction);

    return NextResponse.json({ transaction: newTransaction }, { status: 201 });
  } catch (error) {
    console.error('Error creating transaction:', error);
    return NextResponse.json(
      { error: 'Failed to create transaction' },
      { status: 500 }
    );
  }
} 