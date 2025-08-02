'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface HalfCircleChartProps {
  income: number;
  expenses: number;
  className?: string;
}

export function HalfCircleChart({ income, expenses, className }: HalfCircleChartProps) {
  const balance = income - expenses;
  const total = Math.max(income, expenses); // Use the larger value for scaling
  const incomePercentage = total > 0 ? (income / total) * 100 : 0;
  const expensePercentage = total > 0 ? (expenses / total) * 100 : 0;

  // SVG parameters
  const radius = 80;
  const strokeWidth = 20;
  const centerX = 100;
  const centerY = 100;
  const startAngle = -180; // Start
  const endAngle = 0; // End at bottom (half circle)

  // Calculate arc paths - show income and expenses as separate arcs
  const incomeAngle = (incomePercentage / 100) * 180;
  const expenseAngle = (expensePercentage / 100) * (180-incomeAngle);

  const createArcPath = (startAngleDeg: number, endAngleDeg: number) => {
    const startAngleRad = (startAngleDeg * Math.PI) / 180;
    const endAngleRad = (endAngleDeg * Math.PI) / 180;
    
    const x1 = centerX + radius * Math.cos(startAngleRad);
    const y1 = centerY + radius * Math.sin(startAngleRad);
    const x2 = centerX + radius * Math.cos(endAngleRad);
    const y2 = centerY + radius * Math.sin(endAngleRad);
    
    const largeArcFlag = Math.abs(endAngleDeg - startAngleDeg) > 180 ? 1 : 0;
    
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <Card className={cn("half-circle-chart-container", className)}>
      <CardHeader className="half-circle-chart-header">
        <CardTitle 
          id="half-circle-chart-title"
          className="half-circle-chart-title"
        >
          Current Month Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="half-circle-chart-content">
        {/* Chart Visualization */}
        <div className="half-circle-chart-visualization" role="img" aria-labelledby="half-circle-chart-title">
          <svg 
            width="200" 
            height="110" 
            // viewBox="0 0 200 120"
            className="half-circle-chart-svg"
            aria-hidden="true"
          >
            {/* Background arc */}
            <path
              d={createArcPath(startAngle, endAngle)}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              className="half-circle-chart-background"
            />
            
            {/* Income arc */}
            {income > 0 && (
              <path
                d={createArcPath(startAngle, startAngle + incomeAngle)}
                fill="none"
                stroke="#10b981"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                className="half-circle-chart-income-arc"
              />
            )}
            
            {/* Expense arc */}
            {expenses > 0 && (
              <path
                d={createArcPath(startAngle + incomeAngle, startAngle + incomeAngle + expenseAngle)}
                fill="none"
                stroke="#ef4444"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                className="half-circle-chart-expense-arc"
              />
            )}
            
            {/* Center text */}
            <text
              x={centerX}
              y={centerY+5}
              textAnchor="middle"
              className="half-circle-chart-total-amount"
            >
              {formatCurrency(balance)}
            </text>
            <text
              x={centerX}
              y={centerY - 15}
              textAnchor="middle"
              className="half-circle-chart-total-label"
            >
              Balance
            </text>
          </svg>
        </div>

        {/* Chart Legend */}
        <div className="half-circle-chart-legend" role="list" aria-label="Chart legend">
          <div className="half-circle-chart-legend-item" role="listitem">
            <div className="half-circle-chart-legend-indicator">
              <div className="half-circle-chart-legend-color half-circle-chart-legend-color-income"></div>
              <span className="half-circle-chart-legend-label">Income</span>
            </div>
            <Badge 
              variant="secondary" 
              className="half-circle-chart-legend-value half-circle-chart-legend-value-income"
            >
              {formatCurrency(income)}
            </Badge>
          </div>
          
          <div className="half-circle-chart-legend-item" role="listitem">
            <div className="half-circle-chart-legend-indicator">
              <div className="half-circle-chart-legend-color half-circle-chart-legend-color-expense"></div>
              <span className="half-circle-chart-legend-label">Expenses</span>
            </div>
            <Badge 
              variant="secondary" 
              className="half-circle-chart-legend-value half-circle-chart-legend-value-expense"
            >
              {formatCurrency(expenses)}
            </Badge>
          </div>
          
          <div className="half-circle-chart-legend-item half-circle-chart-legend-balance" role="listitem">
            <span className="half-circle-chart-legend-label">Balance</span>
            <Badge 
              variant="outline" 
              className={cn(
                "half-circle-chart-legend-value",
                balance >= 0 ? "half-circle-chart-legend-value-positive" : "half-circle-chart-legend-value-negative"
              )}
            >
              {formatCurrency(balance)}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 