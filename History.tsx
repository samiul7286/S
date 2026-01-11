
import React, { useState } from 'react';
import { Search, Calendar, Trash2, Edit2, Filter } from 'lucide-react';
import { Transaction, TransactionType } from '../types';
import { CATEGORY_ICONS, CATEGORY_COLORS } from '../constants';

interface HistoryProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onEdit: (transaction: Transaction) => void;
}

const History: React.FC<HistoryProps> = ({ transactions, onDelete, onEdit }) => {
  const [filter, setFilter] = useState<'all' | 'today' | 'month'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = React.useMemo(() => {
    let result = [...transactions].sort((a, b) => b.createdAt - a.createdAt);
    
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const thisMonth = now.toISOString().substring(0, 7);

    if (filter === 'today') {
      result = result.filter(t => t.date === today);
    } else if (filter === 'month') {
      result = result.filter(t => t.date.startsWith(thisMonth));
    }

    if (searchQuery) {
      result = result.filter(t => 
        t.note.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return result;
  }, [transactions, filter, searchQuery]);

  return (
    <div className="space-y-6 pb-24">
      {/* Header & Filter */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-800">History</h2>
            <div className="flex bg-slate-100 p-1 rounded-xl">
                <button 
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${filter === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >All</button>
                <button 
                  onClick={() => setFilter('today')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${filter === 'today' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >Today</button>
                <button 
                  onClick={() => setFilter('month')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${filter === 'month' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >Month</button>
            </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search notes or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
          />
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-slate-500 text-sm">No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map(t => (
            <div key={t.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between active:scale-95 transition-transform">
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${CATEGORY_COLORS[t.category]}`}>
                  {CATEGORY_ICONS[t.category]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 leading-none mb-1">{t.category}</h4>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{t.date}</p>
                  {t.note && <p className="text-xs text-slate-500 mt-1 line-clamp-1 italic">"{t.note}"</p>}
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <p className={`font-bold text-lg ${t.type === TransactionType.INCOME ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {t.type === TransactionType.INCOME ? '+' : '-'}${t.amount}
                </p>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => onEdit(t)}
                    className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => onDelete(t.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
