
import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Wallet, Sparkles } from 'lucide-react';
import { Transaction, TransactionType } from '../types';
import { getFinancialAdvice } from '../services/gemini';

interface DashboardProps {
  transactions: Transaction[];
}

const Dashboard: React.FC<DashboardProps> = ({ transactions }) => {
  const [advice, setAdvice] = useState<string>("Analyzing your spending...");
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);

  const stats = React.useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === TransactionType.INCOME)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .reduce((sum, t) => sum + t.amount, 0);

    const todayStr = new Date().toISOString().split('T')[0];
    const todayIncome = transactions
      .filter(t => t.type === TransactionType.INCOME && t.date === todayStr)
      .reduce((sum, t) => sum + t.amount, 0);

    const todayExpense = transactions
      .filter(t => t.type === TransactionType.EXPENSE && t.date === todayStr)
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      balance: totalIncome - totalExpense,
      totalIncome,
      totalExpense,
      todayIncome,
      todayExpense
    };
  }, [transactions]);

  useEffect(() => {
    const fetchAdvice = async () => {
      if (transactions.length === 0) {
        setAdvice("Start adding transactions to get AI-powered financial tips!");
        return;
      }
      setIsLoadingAdvice(true);
      const res = await getFinancialAdvice(transactions);
      setAdvice(res);
      setIsLoadingAdvice(false);
    };

    fetchAdvice();
  }, [transactions.length]);

  return (
    <div className="space-y-6 pb-24">
      {/* Balance Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200">
        <p className="text-indigo-100 text-sm font-medium mb-1">Total Balance</p>
        <h2 className="text-4xl font-bold tracking-tight mb-6">
          ${stats.balance.toLocaleString()}
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2 bg-white/10 rounded-2xl p-3">
            <div className="bg-emerald-400/20 p-2 rounded-xl">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-[10px] text-indigo-100 uppercase font-bold">Income</p>
              <p className="font-semibold text-sm">${stats.totalIncome.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 rounded-2xl p-3">
            <div className="bg-rose-400/20 p-2 rounded-xl">
              <TrendingDown className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <p className="text-[10px] text-indigo-100 uppercase font-bold">Expense</p>
              <p className="font-semibold text-sm">${stats.totalExpense.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insight Section */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <Sparkles className="w-12 h-12 text-indigo-600" />
        </div>
        <div className="flex items-center space-x-2 mb-3">
          <div className="bg-indigo-50 p-1.5 rounded-lg">
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-800">AI Assistant Insights</h3>
        </div>
        <p className={`text-slate-600 text-sm leading-relaxed ${isLoadingAdvice ? 'animate-pulse' : ''}`}>
          {advice}
        </p>
      </div>

      {/* Today's Stats */}
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-3 ml-1">Today's Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-slate-400 text-xs font-semibold mb-1">Today's Income</p>
            <p className="text-emerald-600 font-bold text-xl">${stats.todayIncome.toLocaleString()}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-slate-400 text-xs font-semibold mb-1">Today's Spent</p>
            <p className="text-rose-600 font-bold text-xl">${stats.todayExpense.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
