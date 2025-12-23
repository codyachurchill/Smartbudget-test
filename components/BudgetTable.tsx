
import React from 'react';
import { CategoryGroup } from '../types';
import { formatCurrency } from '../utils';

interface BudgetTableProps {
  categories: CategoryGroup[];
}

const BudgetTable: React.FC<BudgetTableProps> = ({ categories }) => {
  return (
    <div className="space-y-8 pb-32">
      {categories.map((group) => (
        <div key={group.name} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 tracking-tight">{group.name}</h3>
            <span className="text-sm font-semibold text-slate-500">
              Target: {formatCurrency(group.subtotal)}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
                  <th className="px-6 py-3 w-16">Line</th>
                  <th className="px-6 py-3">Item</th>
                  <th className="px-6 py-3">Planned</th>
                  <th className="px-6 py-3">Actual</th>
                  <th className="px-6 py-3">Remaining</th>
                  <th className="px-6 py-3 w-48 text-right pr-6">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {group.items.map((item) => {
                  const remaining = item.planned - item.spent;
                  const progress = item.planned > 0 ? Math.min(100, (item.spent / item.planned) * 100) : 0;
                  const isOver = item.spent > item.planned && item.planned > 0;

                  return (
                    <tr key={item.id} className="hover:bg-indigo-50/30 transition-colors group">
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold mono group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                          {item.id}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-700">{item.name}</td>
                      <td className="px-6 py-4 text-slate-500 font-medium">{formatCurrency(item.planned)}</td>
                      <td className="px-6 py-4 font-bold text-slate-800">{formatCurrency(item.spent)}</td>
                      <td className={`px-6 py-4 font-bold ${remaining < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                        {formatCurrency(remaining)}
                      </td>
                      <td className="px-6 py-4 pr-6">
                        <div className="flex items-center gap-3">
                           <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full transition-all duration-500 ${isOver ? 'bg-rose-500' : progress >= 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                                style={{ width: `${progress}%` }}
                              />
                           </div>
                           <span className="text-[10px] font-bold text-slate-400 w-8">{Math.round(progress)}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BudgetTable;
