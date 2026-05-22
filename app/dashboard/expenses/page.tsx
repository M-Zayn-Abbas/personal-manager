"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, Wallet, TrendingUp, Calendar } from 'lucide-react';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const fetchExpenses = async () => {
    try {
      const res = await fetch('/api/expenses');
      if (res.ok) {
        const data = await res.json();
        setExpenses(data);
      }
    } catch (error) {
      console.error('Failed to fetch expenses', error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const body = {
      title: formData.get('title'),
      amountPKR: Number(formData.get('amountPKR')),
      category: formData.get('category'),
      date: formData.get('date') || new Date().toISOString()
    };

    try {
      const res = await fetch('/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        setShowModal(false);
        fetchExpenses();
      }
    } catch (error) {
      console.error('Failed to add expense', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this expense?')) return;
    try {
      const res = await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setExpenses(prev => prev.filter(e => e._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete', error);
    }
  };

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalMonthlyPKR = monthlyExpenses.reduce((sum, e) => sum + e.amountPKR, 0);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Expense Management
        </h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors backdrop-blur-md border border-white/10">
          <Plus className="w-4 h-4" /> Add Expense
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white/[0.02] backdrop-blur-xl border border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/60">This Month (PKR)</CardTitle>
            <Wallet className="h-4 w-4 text-rose-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">
              Rs. {totalMonthlyPKR.toLocaleString()}
            </div>
            <p className="text-xs text-white/50 mt-1">Total expenses logged this month</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/[0.02] backdrop-blur-xl border border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/60">Monthly Entries</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">
              {monthlyExpenses.length}
            </div>
            <p className="text-xs text-white/50 mt-1">Transactions recorded</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/[0.02] backdrop-blur-xl border border-white/10">
        <CardHeader>
          <CardTitle className="text-xl text-white">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-white/50 uppercase bg-white/5">
                <tr>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Description</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium text-right">Amount (PKR)</th>
                  <th className="px-6 py-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {expenses.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-white/50">No expenses recorded yet.</td>
                  </tr>
                ) : expenses.map((expense) => (
                  <tr key={expense._id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4 text-white/80 whitespace-nowrap">
                      {new Date(expense.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 font-medium text-white">
                      {expense.title}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded-md text-xs font-medium bg-white/5 text-white/70 border border-white/10">
                        {expense.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-rose-400">
                      - Rs. {expense.amountPKR.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => handleDelete(expense._id)} className="text-white/50 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-4">Log Expense</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-white/70">Description</label>
                <input name="title" required placeholder="Software subscription, Upwork Connects..." className="w-full bg-white/[0.05] p-3 rounded-lg border border-white/10 text-white focus:ring-2 focus:ring-white/20 outline-none" />
              </div>
              <div>
                <label className="block text-sm mb-1 text-white/70">Amount (PKR)</label>
                <input name="amountPKR" type="number" required placeholder="e.g. 5000" className="w-full bg-white/[0.05] p-3 rounded-lg border border-white/10 text-white focus:ring-2 focus:ring-white/20 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1 text-white/70">Category</label>
                  <select name="category" required className="w-full bg-[#111] p-3 rounded-lg border border-white/10 text-white focus:ring-2 focus:ring-white/20 outline-none">
                    <option value="Tools/Software">Tools & Software</option>
                    <option value="Marketing">Marketing (Connects)</option>
                    <option value="Contractors">Contractors</option>
                    <option value="Operations">Operations</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-1 text-white/70">Date</label>
                  <input name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} className="w-full bg-white/[0.05] p-3 rounded-lg border border-white/10 text-white focus:ring-2 focus:ring-white/20 outline-none [color-scheme:dark]" />
                </div>
              </div>
              
              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-white/50 hover:text-white transition-colors">Cancel</button>
                <button type="submit" className="bg-white text-black px-6 py-2 rounded-lg font-bold hover:bg-white/90 transition-colors">Save Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
