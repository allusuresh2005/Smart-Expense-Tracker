import type { Category, Expense } from './definitions';

// In a real application, this would come from a database.
// For now, we'll use an in-memory store.

let categories: Category[] = [
  { id: 'cat-1', name: 'Food', icon: 'Utensils' },
  { id: 'cat-2', name: 'Transport', icon: 'Car' },
  { id: 'cat-3', name: 'Shopping', icon: 'ShoppingCart' },
  { id: 'cat-4', name: 'Bills', icon: 'Receipt' },
  { id: 'cat-5', name: 'Entertainment', icon: 'Film' },
  { id: 'cat-6', name: 'Health', icon: 'HeartPulse' },
  { id: 'cat-7', name: 'Rent', icon: 'Home' },
];

let expenses: Expense[] = [
    { id: 'exp-1', amount: 12.50, categoryId: 'cat-1', date: new Date(new Date().setDate(new Date().getDate() - 1)), description: 'Lunch with colleagues' },
    { id: 'exp-2', amount: 45.00, categoryId: 'cat-2', date: new Date(new Date().setDate(new Date().getDate() - 1)), description: 'Fuel for car' },
    { id: 'exp-3', amount: 125.99, categoryId: 'cat-3', date: new Date(new Date().setDate(new Date().getDate() - 2)), description: 'New shoes' },
    { id: 'exp-4', amount: 80.00, categoryId: 'cat-4', date: new Date(new Date().setDate(new Date().getDate() - 3)), description: 'Electricity bill' },
    { id: 'exp-5', amount: 25.00, categoryId: 'cat-5', date: new Date(new Date().setDate(new Date().getDate() - 3)), description: 'Cinema tickets' },
    { id: 'exp-6', amount: 50.00, categoryId: 'cat-6', date: new Date(new Date().setDate(new Date().getDate() - 4)), description: 'Pharmacy' },
    { id: 'exp-7', amount: 800.00, categoryId: 'cat-7', date: new Date(new Date().setDate(new Date().getDate() - 20)), description: 'Monthly Rent' },
    { id: 'exp-8', amount: 22.75, categoryId: 'cat-1', date: new Date(new Date().setDate(new Date().getDate() - 35)), description: 'Groceries' },
    { id: 'exp-9', amount: 30.00, categoryId: 'cat-2', date: new Date(new Date().setDate(new Date().getDate() - 36)), description: 'Taxi ride' },
];

export async function getCategories(): Promise<Category[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 50));
  return categories;
}

export async function getExpenses(filters: { from?: Date, to?: Date } = {}): Promise<Expense[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  let filteredExpenses = [...expenses];
  if (filters.from) {
    const fromDate = new Date(filters.from);
    fromDate.setHours(0, 0, 0, 0);
    filteredExpenses = filteredExpenses.filter(e => e.date >= fromDate);
  }
  if (filters.to) {
    const toDate = new Date(filters.to);
    toDate.setHours(23, 59, 59, 999); // Include the whole "to" day
    filteredExpenses = filteredExpenses.filter(e => e.date <= toDate);
  }
  return filteredExpenses.sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function addExpense(expenseData: Omit<Expense, 'id' | 'date'> & { date: string }): Promise<Expense> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 200));
  const newExpense: Expense = {
    id: `exp-${Date.now()}`,
    ...expenseData,
    date: new Date(expenseData.date),
  };
  expenses.unshift(newExpense);
  return newExpense;
}

export async function deleteExpense(expenseId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 50));
    expenses = expenses.filter(exp => exp.id !== expenseId);
}

export async function addCategory(categoryData: Omit<Category, 'id'>): Promise<Category> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 200));
  const newCategory: Category = {
    id: `cat-${Date.now()}`,
    ...categoryData,
  };
  categories.push(newCategory);
  return newCategory;
}
