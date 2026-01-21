"use client";

import * as React from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Expense } from '@/lib/definitions';
import { formatCurrency } from '@/lib/utils';
import { format, subDays } from 'date-fns';

interface MonthlySpendingChartProps {
  expenses: Expense[];
}

export default function MonthlySpendingChart({ expenses }: MonthlySpendingChartProps) {
  const data = React.useMemo(() => {
    const last30Days = new Map<string, number>();
    for (let i = 29; i >= 0; i--) {
      const date = subDays(new Date(), i);
      last30Days.set(format(date, 'MMM d'), 0);
    }

    expenses.forEach(expense => {
      const thirtyDaysAgo = subDays(new Date(), 30);
      if (expense.date >= thirtyDaysAgo) {
        const day = format(expense.date, 'MMM d');
        if (last30Days.has(day)) {
          last30Days.set(day, last30Days.get(day)! + expense.amount);
        }
      }
    });

    return Array.from(last30Days.entries()).map(([name, total]) => ({ name, total }));
  }, [expenses]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending Trend</CardTitle>
        <CardDescription>
          Your spending over the last 30 days.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              tickFormatter={(value) => formatCurrency(value as number)}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={80}
            />
            <Tooltip
              cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                      <p className="text-sm font-medium">{label}</p>
                      <p className="text-sm text-primary">{`Spent: ${formatCurrency(payload[0].value as number)}`}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area type="monotone" dataKey="total" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorTotal)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
