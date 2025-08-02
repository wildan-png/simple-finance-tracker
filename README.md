# Simple Finance Tracker

A mobile-first web application for tracking personal income and expenses with a visual half-circle chart representation. Built with Next.js, TypeScript, Tailwind CSS, and ShadCN/ui components.

## Features

- 📊 **Visual Dashboard**: Half-circle chart showing current month's income vs expenses
- 📱 **Mobile-First Design**: Optimized for mobile devices with responsive layout
- 💾 **Local Storage**: SQLite database for secure, local data storage
- ➕ **Easy Entry**: Floating action button for quick transaction entry
- 📝 **Transaction Management**: Add, edit, and delete transactions
- 🔄 **Pull-to-Refresh**: Native mobile interaction for data updates
- 🎨 **Modern UI**: Clean interface using ShadCN/ui components
- 🌙 **Theme Support**: Built-in dark/light mode support

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, ShadCN/ui
- **Database**: SQLite with better-sqlite3
- **Charts**: Custom SVG half-circle implementation
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd simple-finance-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── transactions/  # Transaction CRUD endpoints
│   │   └── summary/       # Financial summary endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page component
├── components/            # React components
│   ├── ui/               # ShadCN/ui components
│   │   └── half-circle-chart.tsx
│   ├── bottom-navigation.tsx
│   ├── dashboard-page.tsx
│   ├── floating-action-button.tsx
│   ├── settings-page.tsx
│   ├── transaction-form.tsx
│   ├── transaction-list.tsx
│   └── transactions-page.tsx
└── lib/                  # Utility functions
    ├── database.ts       # SQLite database setup
    └── utils.ts          # ShadCN utility functions
```

## Database Schema

The application uses SQLite with a single `transactions` table:

```sql
CREATE TABLE transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount DECIMAL(10,2) NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  date DATE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Create new transaction
- `GET /api/transactions/[id]` - Get transaction by ID
- `PUT /api/transactions/[id]` - Update transaction
- `DELETE /api/transactions/[id]` - Delete transaction
- `GET /api/summary` - Get financial summary

## Mobile-First Design

The application is designed with mobile devices in mind:

- **Bottom Navigation**: Easy thumb navigation
- **Floating Action Button**: Quick access to add transactions
- **Pull-to-Refresh**: Native mobile interaction
- **Touch-Friendly**: Large touch targets and proper spacing
- **Responsive**: Works on all screen sizes

## Data Privacy

- All data is stored locally using SQLite
- No cloud synchronization or external data transmission
- Data remains on your device for maximum privacy

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
