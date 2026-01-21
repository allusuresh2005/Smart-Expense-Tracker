"use client";

import * as React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Category, Expense } from '@/lib/definitions';
import { formatCurrency } from '@/lib/utils';

interface CategorySpendingChartProps {
  expenses: Expense[];
  categories: Category[];
}

export default function CategorySpendingChart({ expenses, categories }: CategorySpendingChartProps) {
  const data = React.useMemo(() => {
    const categoryMap = new Map<string, { name: string; total: number }>();
    categories.forEach(cat => {
      categoryMap.set(cat.id, { name: cat.name, total: 0 });
    });

    expenses.forEach(expense => {
      if (categoryMap.has(expense.categoryId)) {
        const current = categoryMap.get(expense.categoryId)!;
        current.total += expense.amount;
      }
    });

    return Array.from(categoryMap.values()).filter(d => d.total > 0).sort((a,b) => b.total - a.total);
  }, [expenses, categories]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>
          A breakdown of your spending by category for the selected period.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis
              tickFormatter={(value) => formatCurrency(value as number)}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={80}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col space-y-1">
                          <span className="text-sm text-muted-foreground">{label}</span>
                          <span className="font-bold">{formatCurrency(payload[0].value as number)}</span>
                        </div>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
