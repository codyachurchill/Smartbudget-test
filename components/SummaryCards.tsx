
import React from 'react';
import { formatCurrency } from '../utils';

interface SummaryCardsProps {
  income: number;
  totalPlanned: number;
  totalSpent: number;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ income, totalPlanned, totalSpent }) => {
  const leftToSpend = income - totalSpent;
  const budgetUtilization = totalPlanned > 0 ? (totalSpent / totalPlanned) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Income</p>
        <p className="text-2xl font-bold text-indigo-600">{formatCurrency(income)}</p>
        <div className="mt-2 text-[10px] text-slate-400 font-medium">Recorded via line 0</div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Spent</p>
        <p className="text-2xl font-bold text-slate-900">{formatCurrency(totalSpent)}</p>
        <div className="mt-2 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-500" 
            style={{ width: `${Math.min(100, budgetUtilization)}%` }}
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Left to Allocate</p>
        <p className="text-2xl font-bold text-emerald-600">{formatCurrency(Math.max(0, income - totalPlanned))}</p>
        <div className="mt-2 text-[10px] text-slate-400 font-medium">Beyond planned budget</div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Cash</p>
        <p className={`text-2xl font-bold ${leftToSpend < 0 ? 'text-rose-600' : 'text-slate-900'}`}>
          {formatCurrency(leftToSpend)}
        </p>
        <div className="mt-2 text-[10px] text-slate-400 font-medium">Income minus actual expenses</div>
      </div>
    </div>
  );
};

export default SummaryCards;
