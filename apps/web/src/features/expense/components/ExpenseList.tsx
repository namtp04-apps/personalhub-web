import type { SearchExpenseItem } from '@repo/api';
import { ExpenseListItem } from './ExpenseListItem';

interface Props {
  data: SearchExpenseItem[];
}

export const ExpenseList = (props: Props) => {
  const { data } = props;

  return (
    <div className="grid gap-3">
      {data.map((expense) => (
        <ExpenseListItem key={expense.id} {...expense} />
      ))}
    </div>
  );
};
