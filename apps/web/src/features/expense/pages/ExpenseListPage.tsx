import { useSearchExpenses } from '@repo/api';
import { ExpenseList } from '../components';
import { AppLink } from '@/components/navigation';

export const ExpenseListPagePage = () => {
  const expenses = useSearchExpenses(undefined, {
    query: {
      placeholderData: (prev) => prev,
    },
  });

  return (
    <div>
      <AppLink href="/">Back</AppLink>
      <ExpenseList data={expenses.data?.data?.content || []} />
    </div>
  );
};
