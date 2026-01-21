import { PocketKnife } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <div className="flex items-center gap-2">
        <PocketKnife className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold tracking-tight">ExpenseWise</h1>
      </div>

      <div className="relative ml-auto flex-1 md:grow-0">
        {/* Can be used for search bar later */}
      </div>
      <Button asChild>
        <Link href="/login">Login</Link>
      </Button>
    </header>
  );
}
