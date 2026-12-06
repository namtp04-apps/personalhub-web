import type { SearchExpenseItem } from '@repo/api';
import { Label, Surface } from '@repo/ui';

interface Props extends SearchExpenseItem {}

export const ExpenseListItem = (props: Props) => {
  const { amount, categoryName, createdAt, id, name, note, occurredAt, purpose, updatedAt } = props;

  return (
    <Surface>
      <Label>{name}</Label>
      <span>{amount}</span>
    </Surface>
  );
};
