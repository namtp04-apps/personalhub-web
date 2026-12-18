import { useSearchExpenses } from '@repo/api';
import { AppLink } from '@/shared/components/navigation';
import { ExpenseTable } from '../components/expense-table';
import { useUser } from '@/providers/use-user';

export const ExpenseListPagePage = () => {
  const { profile } = useUser();
  const expenses = useSearchExpenses(undefined, {
    query: {
      placeholderData: (prev) => prev,
    },
  });

  return (
    <div>
      {profile?.email}
      <AppLink href="/">Back</AppLink>
      <ExpenseTable data={expenses.data?.data?.content || []} />
    </div>
  );
};
