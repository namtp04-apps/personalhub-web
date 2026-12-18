import { createColumnHelper } from '@tanstack/react-table';
import { Chip, type ChipProps } from '@repo/ui';
import type { SearchExpenseItem } from '@repo/api';
import { DataTable, useDataTable } from '@/shared/components/data-table';
import { Currency } from '@/shared/components/currency';
import { useUserPreferences } from '@/stores/user/user-preference-store';

const statusColorMap: Record<SearchExpenseItem['purpose'], ChipProps['color']> = {
  BUSINESS: 'success',
  FAMILY: 'accent',
  PERSONAL: 'default',
};

const columnHelper = createColumnHelper<SearchExpenseItem>();
const columns = [
  columnHelper.accessor('name', { header: 'Name' }),
  columnHelper.accessor('categoryName', { header: 'Category' }),
  columnHelper.accessor('purpose', {
    cell: (info) => (
      <Chip color={statusColorMap[info.getValue()]} size="sm" variant="soft">
        {info.getValue()}
      </Chip>
    ),
    header: 'Purpose',
  }),
  columnHelper.accessor('amount', {
    header: 'Amount',
    cell: (data) => {
      const preference = useUserPreferences.getState();

      return <Currency value={data.getValue()} locale={preference.locale} currency={preference.currency} />;
    },
  }),
];

interface ExpenseTableProps {
  data: SearchExpenseItem[];
}

export const ExpenseTable = ({ data }: ExpenseTableProps) => {
  const table = useDataTable<SearchExpenseItem>({
    columns,
    data,
  });

  return <DataTable table={table} />;
};
