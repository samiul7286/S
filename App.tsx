
import React, { useState, useEffect } from 'react';
import { Plus, Home, History as HistoryIcon, User as UserIcon } from 'lucide-react';
import { Transaction, View, UserProfile } from './types';
import { getTransactions, saveTransactions, getUserProfile } from './services/storage';

// Components
import Dashboard from './components/Dashboard';
import History from './components/History';
import Profile from './components/Profile';
import TransactionForm from './components/TransactionForm';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>({ name: 'Guest User' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  useEffect(() => {
    setTransactions(getTransactions());
    setUserProfile(getUserProfile());
  }, []);

  const handleAddTransaction = (newTx: Omit<Transaction, 'id' | 'createdAt'>) => {
    const transaction: Transaction = {
      ...newTx,
      id: editingTransaction ? editingTransaction.id : Math.random().toString(36).substr(2, 9),
      createdAt: editingTransaction ? editingTransaction.createdAt : Date.now()
    };

    let updatedTxs;
    if (editingTransaction) {
      updatedTxs = transactions.map(t => t.id === editingTransaction.id ? transaction : t);
    } else {
      updatedTxs = [...transactions, transaction];
    }

    setTransactions(updatedTxs);
    saveTransactions(updatedTxs);
    setIsFormOpen(false);
    setEditingTransaction(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this record?")) {
      const updated = transactions.filter(t => t.id !== id);
      setTransactions(updated);
      saveTransactions(updated);
    }
  };

  const handleEdit = (tx: Transaction) => {
    setEditingTransaction(tx);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen max-w-lg mx-auto bg-slate-50 flex flex-col relative overflow-x-hidden">
      {/* Dynamic Header */}
      <header className="px-6 pt-8 pb-4 bg-slate-50 sticky top-0 z-40">
        <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-0.5">Welcome Back,</p>
              <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">{userProfile.name}</h1>
            </div>
            <div className="w-10 h-10 bg-indigo-100 rounded-2xl flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-indigo-600" />
            </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-6 pt-2">
        {currentView === 'dashboard' && <Dashboard transactions={transactions} />}
        {currentView === 'history' && (
          <History 
            transactions={transactions} 
            onDelete={handleDelete} 
            onEdit={handleEdit} 
          />
        )}
        {currentView === 'profile' && (
          <Profile 
            profile={userProfile} 
            setProfile={setUserProfile} 
          />
        )}
      </main>

      {/* Floating Action Button */}
      <button 
        onClick={() => {
            setEditingTransaction(null);
            setIsFormOpen(true);
        }}
        className="fixed bottom-24 right-6 w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-indigo-300 active:scale-90 transition-transform z-50 border-4 border-white"
      >
        <Plus className="w-8 h-8" />
      </button>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white/80 backdrop-blur-md border-t border-slate-100 flex items-center justify-around py-3 px-6 safe-bottom z-40">
        <button 
          onClick={() => setCurrentView('dashboard')}
          className={`flex flex-col items-center space-y-1 group ${currentView === 'dashboard' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <div className={`p-2 rounded-xl transition-colors ${currentView === 'dashboard' ? 'bg-indigo-50' : 'group-hover:bg-slate-50'}`}>
            <Home className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold uppercase">Home</span>
        </button>
        <button 
          onClick={() => setCurrentView('history')}
          className={`flex flex-col items-center space-y-1 group ${currentView === 'history' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <div className={`p-2 rounded-xl transition-colors ${currentView === 'history' ? 'bg-indigo-50' : 'group-hover:bg-slate-50'}`}>
            <HistoryIcon className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold uppercase">History</span>
        </button>
        <div className="w-12 h-12" aria-hidden="true" /> {/* Spacer for FAB */}
        <button 
          onClick={() => setCurrentView('profile')}
          className={`flex flex-col items-center space-y-1 group ${currentView === 'profile' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <div className={`p-2 rounded-xl transition-colors ${currentView === 'profile' ? 'bg-indigo-50' : 'group-hover:bg-slate-50'}`}>
            <UserIcon className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold uppercase">Profile</span>
        </button>
      </nav>

      {/* Modals */}
      {isFormOpen && (
        <TransactionForm 
          onSave={handleAddTransaction} 
          onClose={() => setIsFormOpen(false)} 
          initialData={editingTransaction}
        />
      )}
    </div>
  );
};

export default App;
