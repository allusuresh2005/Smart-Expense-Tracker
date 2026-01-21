"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Category, Expense } from "@/lib/definitions";
import { formatCurrency } from "@/lib/utils";
import { format } from "date-fns";
import { CategoryIcon } from "../category-icon";
import { Button } from "../ui/button";
import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import React from "react";
import { useToast } from "@/hooks/use-toast";
import { deleteExpenseAction } from "@/lib/actions";

interface RecentExpensesProps {
  expenses: Expense[];
  categories: Category[];
}

export default function RecentExpenses({ expenses, categories }: RecentExpensesProps) {
  const categoryMap = new Map(categories.map(c => [c.id, c]));
  const { toast } = useToast();
  const [isPending, startTransition] = React.useTransition();
  
  const handleDelete = (expenseId: string) => {
    startTransition(async () => {
      const result = await deleteExpenseAction(expenseId);
      toast({
        title: result.message,
        variant: result.message.includes("successfully") ? "default" : "destructive",
      });
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Expenses</CardTitle>
        <CardDescription>
          Here are your 5 most recent transactions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Date</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="w-[50px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.length > 0 ? (
                expenses.map((expense) => {
                  const category = categoryMap.get(expense.categoryId);
                  return (
                    <TableRow key={expense.id}>
                      <TableCell className="font-medium">
                        {format(expense.date, "dd MMM, yyyy")}
                      </TableCell>
                      <TableCell>
                        {category && (
                           <Badge variant="outline">
                            <CategoryIcon name={category.icon} className="mr-1 h-3 w-3" />
                            {category.name}
                           </Badge>
                        )}
                      </TableCell>
                      <TableCell>{expense.description}</TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(expense.amount)}
                      </TableCell>
                      <TableCell className="text-right">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" disabled={isPending}>
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Delete</span>
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete this expense.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(expense.id)}>
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No recent expenses.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
