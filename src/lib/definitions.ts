import type { ElementType } from 'react';

export type Category = {
  id: string;
  name: string;
  icon: string;
};

export type Expense = {
  id:string;
  amount: number;
  categoryId: string;
  date: Date;
  description: string;
};
