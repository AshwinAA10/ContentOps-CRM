import React, { useState } from 'react';
import { 
  useReactTable, 
  getCoreRowModel, 
  flexRender, 
  createColumnHelper,
  getSortedRowModel,
  SortingState
} from '@tanstack/react-table';
import { MoreHorizontal, ArrowUpDown, Check, User } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface AssetListViewProps {
  data: any[];
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  onSelectAll?: (ids: string[]) => void;
}

export const AssetListView: React.FC<AssetListViewProps> = ({ 
  data, 
  selectedIds = [], 
  onToggleSelect, 
  onSelectAll 
}) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const columnHelper = createColumnHelper<any>();

  const isAllSelected = data.length > 0 && selectedIds.length === data.length;

  const handleSelectAll = () => {
    if (isAllSelected) {
      onSelectAll?.([]);
    } else {
      onSelectAll?.(data.map(d => d.id));
    }
  };

  const columns = [
    columnHelper.display({
      id: 'selection',
      header: () => (
        <div 
          onClick={handleSelectAll}
          className={`w-4 h-4 rounded flex items-center justify-center cursor-pointer border ${isAllSelected ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-300'}`}
        >
          {isAllSelected && <Check size={12} className="text-white" />}
        </div>
      ),
      cell: info => {
        const isSelected = selectedIds.includes(info.row.original.id);
        return (
          <div 
            onClick={() => onToggleSelect?.(info.row.original.id)}
            className={`w-4 h-4 rounded flex items-center justify-center cursor-pointer border transition-colors ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-300 hover:border-indigo-400'}`}
          >
            {isSelected && <Check size={12} className="text-white" />}
          </div>
        );
      },
    }),
    columnHelper.accessor('name', {
      header: 'Asset Name',
      cell: info => (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden shrink-0 border border-slate-200">
            {info.row.original.url && info.row.original.type === 'IMAGE' ? (
              <img src={info.row.original.url} alt={info.getValue()} className="w-full h-full object-cover" />
            ) : (
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{info.row.original.type?.slice(0, 3)}</span>
            )}
          </div>
          <span className="font-semibold text-slate-900">{info.getValue()}</span>
        </div>
      ),
    }),
    columnHelper.accessor('campaign', {
      header: 'Campaign',
      cell: info => <span className="text-slate-500 font-medium">{info.getValue() || '-'}</span>,
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: info => {
        const status = info.getValue() || 'Draft';
        return (
          <div className="flex items-center">
            <Badge variant={status === 'Approved' ? 'success' : status === 'Review' ? 'warning' : 'neutral'} className="text-[10px] uppercase tracking-wider py-0.5">
              {status}
            </Badge>
          </div>
        );
      },
    }),
    columnHelper.accessor('owner', {
      header: 'Owner',
      cell: info => (
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden border border-white shrink-0">
            <User size={12} className="text-slate-500" />
          </div>
          <span className="text-slate-600 text-xs font-medium">{info.getValue() || 'Unassigned'}</span>
        </div>
      ),
    }),
    columnHelper.accessor('tags', {
      header: 'Tags',
      cell: info => (
        <div className="flex gap-1 flex-wrap">
          {(info.getValue() || ['Campaign']).map((tag: string, i: number) => (
            <span key={i} className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-semibold border border-slate-200">{tag}</span>
          ))}
        </div>
      )
    }),
    columnHelper.accessor('fileSize', {
      header: 'Size',
      cell: info => <span className="text-slate-500 font-medium text-xs">{info.getValue() || '2.4 MB'}</span>,
    }),
    columnHelper.display({
      id: 'actions',
      cell: () => (
        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
          <MoreHorizontal size={16} />
        </button>
      ),
    }),
  ];

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="bg-white rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-premium-border overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="bg-slate-50 border-b border-premium-border">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th 
                    key={header.id} 
                    className={`px-4 py-2.5 font-semibold text-[11px] text-slate-500 uppercase tracking-wider border-r border-premium-border last:border-r-0 ${header.column.getCanSort() ? 'cursor-pointer select-none group hover:bg-slate-100/50 transition-colors' : ''}`}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center space-x-1">
                      <span>{flexRender(header.column.columnDef.header, header.getContext())}</span>
                      {header.column.getCanSort() && (
                        <ArrowUpDown size={12} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-premium-border">
            {table.getRowModel().rows.map(row => {
              const isSelected = selectedIds.includes(row.original.id);
              return (
                <tr key={row.id} className={`transition-colors group ${isSelected ? 'bg-indigo-50/50' : 'hover:bg-slate-50/50'}`}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-4 py-2 border-r border-premium-border/50 last:border-r-0 group-hover:border-premium-border/80 transition-colors">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              );
            })}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-slate-500 font-medium">
                  No assets found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
