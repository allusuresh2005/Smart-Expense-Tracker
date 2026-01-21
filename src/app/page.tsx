import { getCategories, getExpenses } from '@/lib/data';
import Header from '@/components/dashboard/header';
import OverviewCards from '@/components/dashboard/overview-cards';
import ExpenseForm from '@/components/dashboard/expense-form';
import RecentExpenses from '@/components/dashboard/recent-expenses';
import CategorySpendingChart from '@/components/dashboard/category-spending-chart';
import MonthlySpendingChart from '@/components/dashboard/monthly-spending-chart';
import ExpenseReport from '@/components/dashboard/expense-report';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default async function DashboardPage({
  searchParams,
}: {
  searchParams?: {
    from?: string;
    to?: string;
  };
}) {
  const from = searchParams?.from ? new Date(searchParams.from) : undefined;
  const to = searchParams?.to ? new Date(searchParams.to) : undefined;

  const categories = await getCategories();
  const allExpenses = await getExpenses();

  const reportExpenses =
    from || to ? await getExpenses({ from, to }) : allExpenses;

  const recentExpenses = allExpenses.slice(0, 5);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Suspense fallback={<OverviewCards.Skeleton />}>
          <OverviewCards expenses={allExpenses} />
        </Suspense>
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Suspense fallback={<Skeleton className="h-[450px] w-full" />}>
              <ExpenseForm categories={categories} />
            </Suspense>
          </div>
          <div className="lg:col-span-2">
            <Suspense fallback={<Skeleton className="h-[450px] w-full" />}>
              <RecentExpenses
                expenses={recentExpenses}
                categories={categories}
              />
            </Suspense>
          </div>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
          <Suspense fallback={<Skeleton className="h-[350px] w-full" />}>
            <CategorySpendingChart
              expenses={allExpenses}
              categories={categories}
            />
          </Suspense>
          <Suspense fallback={<Skeleton className="h-[350px] w-full" />}>
            <MonthlySpendingChart expenses={allExpenses} />
          </Suspense>
        </div>
        <div>
          <Suspense fallback={<Skeleton className="h-[400px] w-full" />}>
            <ExpenseReport
              expenses={reportExpenses}
              categories={categories}
              from={from}
              to={to}
            />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
