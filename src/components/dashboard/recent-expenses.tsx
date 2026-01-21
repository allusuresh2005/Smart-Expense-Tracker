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

interface RecentExpensesProps {
  expenses: Expense[];
  categories: Category[];
}

export default function RecentExpenses({ expenses, categories }: RecentExpensesProps) {
  const categoryMap = new Map(categories.map(c => [c.id, c]));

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
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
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
