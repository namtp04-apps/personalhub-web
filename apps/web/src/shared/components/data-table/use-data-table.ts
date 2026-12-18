import {
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type OnChangeFn,
  type PaginationState,
  type SortingState,
  type Updater,
} from '@tanstack/react-table';
import { useState } from 'react';

interface UseDataTableOptions<TData> {
  data: TData[];
  rowCount?: number;
  columns: ColumnDef<TData, any>[];

  enableSorting?: boolean;

  sorting?: SortingState;
  pagination?: PaginationState;
  manualPagination?: boolean;
  manualSorting?: boolean;
  onPagination?: OnChangeFn<PaginationState>;
  onSorting?: OnChangeFn<SortingState>;
}
export function useDataTable<TData>({
  columns,
  data,
  rowCount,
  enableSorting = true,
  pagination,
  onPagination,
  sorting,
  onSorting,
  manualPagination = false,
  manualSorting = false,
}: UseDataTableOptions<TData>) {
  const [internalPagination, setInternalPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [internalSorting, setInternalSorting] = useState<SortingState>([]);

  const sortingServer = (updater: Updater<SortingState>) => {
    setInternalSorting(updater);
    setInternalPagination((prev) => ({
      ...prev,
      pageIndex: 0,
    }));
  };

  const table = useReactTable({
    data,
    columns,
    rowCount,

    state: {
      pagination: pagination ?? internalPagination,
      sorting: sorting ?? internalSorting,
    },

    onPaginationChange: onPagination ?? setInternalPagination,
    onSortingChange: onSorting ?? sortingServer,

    enableSorting,

    manualPagination,
    manualSorting,

    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return table;
}
