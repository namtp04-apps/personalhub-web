import { AppLink } from '@/shared/components/navigation';
import { createFileRoute } from '@tanstack/react-router';
export const Route = createFileRoute('/_authenticated/')({ component: Home });

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to Personal Hub</h1>
      <p className="mt-4 space-x-4.5 text-lg">
        <AppLink href="/expenses/" className="link text-sm">
          Expenses
        </AppLink>
        <AppLink href="/expense-categories/" className="link text-sm">
          Expense Categories
        </AppLink>
        <AppLink href="/login" className="button button--ghost">
          Sign In
        </AppLink>
        <AppLink href="/signup" className="button button--primary">
          Sign Up
        </AppLink>
      </p>
    </div>
  );
}
