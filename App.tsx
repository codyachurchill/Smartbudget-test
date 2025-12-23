
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { INITIAL_BUDGET } from './constants';
import { BudgetState, Transaction, CategoryGroup, AppCommand } from './types';
import SummaryCards from './components/SummaryCards';
import BudgetTable from './components/BudgetTable';
import CommandBox from './components/CommandBox';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCurrency } from './utils';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6'];

const getFreshBudget = (): CategoryGroup[] => JSON.parse(JSON.stringify(INITIAL_BUDGET));

const App: React.FC = () => {
  // resetKey forces a hard remount of the entire app component tree
  const [resetKey, setResetKey] = useState(0);

  const [state, setState] = useState<BudgetState>(() => {
    const saved = localStorage.getItem('budget_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.categories)) {
          return parsed;
        }
      } catch (e) {
        console.error("Storage parse error", e);
      }
    }
    return { income: 0, categories: getFreshBudget(), transactions: [] };
  });

  useEffect(() => {
    localStorage.setItem('budget_state', JSON.stringify(state));
  }, [state]);

  const resetData = useCallback(() => {
    const isConfirmed = window.confirm('DANGER: This will wipe all current financial data for this month. Proceed?');
    
    if (isConfirmed) {
      // 1. Wipe persistence
      localStorage.removeItem('budget_state');
      
      // 2. Set state to absolute zero
      const cleanState: BudgetState = {
        income: 0,
        categories: getFreshBudget(),
        transactions: []
      };
      setState(cleanState);
      
      // 3. Force remount to clear any sub-component internal states
      setResetKey(prev => prev + 1);
      
      // 4. Confirmation
      console.log("System Reset Executed.");
    }
  }, []);

  const totalPlanned = useMemo(() => 
    state.categories.reduce((acc, cat) => acc + cat.subtotal, 0), 
  [state.categories]);

  const totalSpent = useMemo(() => 
    state.categories.reduce((acc, cat) => 
      acc + cat.items.reduce((sum, item) => sum + item.spent, 0), 0
    ), 
  [state.categories]);

  const handleCommand = useCallback((cmd: AppCommand) => {
    if (cmd.type === 'reset') {
      resetData();
      return;
    }

    const { amount, line } = cmd;

    setState(prev => {
      if (line === 0) {
        const newTransaction: Transaction = {
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          type: 'INCOME',
          amount,
        };
        return {
          ...prev,
          income: prev.income + amount,
          transactions: [newTransaction, ...prev.transactions].slice(0, 50),
        };
      } else {
        let itemFound = false;
        let targetItemName = '';
        
        const newCategories = prev.categories.map(group => ({
          ...group,
          items: group.items.map(item => {
            if (item.id === line) {
              itemFound = true;
              targetItemName = item.name;
              return { ...item, spent: item.spent + amount };
            }
            return item;
          })
        }));

        if (itemFound) {
          const newTransaction: Transaction = {
            id: crypto.randomUUID(),
            timestamp: Date.now(),
            type: 'EXPENSE',
            amount,
            itemId: line,
            itemName: targetItemName,
          };
          return {
            ...prev,
            categories: newCategories,
            transactions: [newTransaction, ...prev.transactions].slice(0, 50),
          };
        }
        return prev;
      }
    });
  }, [resetData]);

  const chartData = useMemo(() => 
    state.categories
      .filter(c => c.subtotal > 0)
      .map(c => ({ name: c.name, value: c.subtotal })), 
  [state.categories]);

  return (
    <div key={resetKey} className="min-h-screen pb-20 bg-slate-50 transition-all duration-300">
      <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-6 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">January 2026 Financial Command Center</h1>
            <p className="text-indigo-600 text-sm font-semibold uppercase tracking-wider">Churchill Enterprises 2026</p>
          </div>
          <div className="hidden md:block text-right">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">
               Status: Online
             </span>
             <p className="text-[9px] text-slate-400 mt-1 uppercase font-medium">Command 'reset' to clear all actuals</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <SummaryCards 
          income={state.income} 
          totalPlanned={totalPlanned} 
          totalSpent={totalSpent} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <BudgetTable categories={state.categories} />
          </div>

          <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-4">Allocation Mix</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {chartData.map((d, i) => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                      <span className="text-slate-500 font-medium">{d.name}</span>
                    </div>
                    <span className="font-bold text-slate-700">{Math.round((d.value / totalPlanned) * 100)}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-4">Activity Log</h3>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {state.transactions.length === 0 ? (
                  <div className="text-center py-12 px-4">
                    <p className="text-slate-400 text-sm font-medium italic">Ready for input.</p>
                  </div>
                ) : (
                  state.transactions.map(t => (
                    <div key={t.id} className="flex justify-between items-start border-l-4 border-slate-100 pl-4 py-2 hover:border-indigo-200 transition-all">
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          {t.type === 'INCOME' ? 'Income' : t.itemName}
                        </p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                          {new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      <span className={`text-sm font-black tabular-nums ${t.type === 'INCOME' ? 'text-emerald-600' : 'text-slate-700'}`}>
                        {t.type === 'INCOME' ? '+' : '-'}{formatCurrency(t.amount)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <CommandBox onCommand={handleCommand} />
    </div>
  );
};

export default App;
