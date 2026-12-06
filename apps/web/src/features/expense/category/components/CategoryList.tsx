import type { SearchExpenseCategoriesResult } from '@repo/api';
import { ExpenseCategoryListItem } from './CategoryListItem';

interface Props {
  data?: SearchExpenseCategoriesResult;
}

export const ExpenseCategoryList = (props: Props) => {
  const { data } = props;

  return (
    <div className="grid gap-3">
      {data?.content?.map((expense) => (
        <ExpenseCategoryListItem key={expense.id} {...expense} />
      ))}
    </div>
  );
};
