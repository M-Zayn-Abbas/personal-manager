"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Clock, Activity, Trophy, Wrench, Trash2 } from 'lucide-react';

export default function TrackerPage() {
  const [loading, setLoading] = useState(false);
  const [trackers, setTrackers] = useState<any[]>([]);

  const fetchTrackers = async () => {
    try {
      const res = await fetch('/api/tracker');
      if (res.ok) {
        const data = await res.json();
        setTrackers(data);
      }
    } catch (error) {
      console.error('Failed to fetch trackers', error);
    }
  };

  useEffect(() => {
    fetchTrackers();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this reflection?')) return;
    try {
      const res = await fetch(`/api/tracker/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setTrackers(prev => prev.filter(t => t._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const body = {
      date: formData.get('date'),
      hoursWorked: Number(formData.get('hours')),
      outreachCount: Number(formData.get('outreaches')),
      connectsSpent: Number(formData.get('connects')),
      dailyWins: formData.get('wins'),
      tomorrowFix: formData.get('fix')
    };

    try {
      const res = await fetch('/api/tracker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        (e.target as HTMLFormElement).reset();
        fetchTrackers();
      }
    } catch (error) {
      console.error('Failed to save', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
        Daily Accountability Mirror
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 border-white/10 bg-white/[0.02] backdrop-blur-xl border border-white/10 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-xl">Log Today's Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-white/80">Date</label>
                <input name="date" type="date" required className="w-full px-3 py-2 bg-white/[0.05] border-white/10 backdrop-blur-md border border-white/20 rounded-md text-sm focus:ring-2 focus:ring-white/20 outline-none" defaultValue={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-white/80 flex items-center gap-2"><Clock className="w-4 h-4"/> Hours</label>
                  <input name="hours" type="number" step="0.5" required className="w-full px-3 py-2 bg-white/[0.05] border-white/10 backdrop-blur-md border border-white/20 rounded-md text-sm focus:ring-2 focus:ring-white/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-white/80 flex items-center gap-2"><Target className="w-4 h-4"/> Outreaches</label>
                  <input name="outreaches" type="number" required className="w-full px-3 py-2 bg-white/[0.05] border-white/10 backdrop-blur-md border border-white/20 rounded-md text-sm focus:ring-2 focus:ring-white/20 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-white/80 flex items-center gap-2"><Activity className="w-4 h-4"/> Connects Spent</label>
                <input name="connects" type="number" required className="w-full px-3 py-2 bg-white/[0.05] border-white/10 backdrop-blur-md border border-white/20 rounded-md text-sm focus:ring-2 focus:ring-white/20 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-white/80 flex items-center gap-2"><Trophy className="w-4 h-4"/> Daily Wins</label>
                <textarea name="wins" required className="w-full px-3 py-2 bg-white/[0.05] border-white/10 backdrop-blur-md border border-white/20 rounded-md text-sm focus:ring-2 focus:ring-white/20 outline-none min-h-[80px]"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-white/80 flex items-center gap-2"><Wrench className="w-4 h-4"/> Tomorrow's Fix</label>
                <textarea name="fix" required className="w-full px-3 py-2 bg-white/[0.05] border-white/10 backdrop-blur-md border border-white/20 rounded-md text-sm focus:ring-2 focus:ring-white/20 outline-none min-h-[80px]"></textarea>
              </div>
              <button disabled={loading} type="submit" className="w-full py-2 px-4 bg-zinc-100 hover:bg-white text-black rounded-md font-medium transition-colors disabled:opacity-50">
                {loading ? 'Logging...' : 'Log Metrics'}
              </button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-white/10">
          <CardHeader>
            <CardTitle className="text-xl">Recent Reflections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trackers.length === 0 ? (
                <div className="text-white/50 text-sm text-center py-8">No records yet. Start logging!</div>
              ) : trackers.map((tracker) => (
                <div key={tracker._id} className="p-4 rounded-lg bg-white/[0.02] backdrop-blur-sm border-white/10 border border-white/20 relative group">
                  <button 
                    onClick={() => handleDelete(tracker._id)}
                    className="absolute top-4 right-4 text-white/50 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="flex justify-between items-start mb-3 pr-8">
                    <span className="font-semibold text-white/80">{new Date(tracker.date).toLocaleDateString()}</span>
                    <div className="flex gap-3 text-sm text-white/60">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> {tracker.hoursWorked}h</span>
                      <span className="flex items-center gap-1"><Target className="w-3 h-3"/> {tracker.outreachCount}</span>
                      <span className="flex items-center gap-1"><Activity className="w-3 h-3"/> {tracker.connectsSpent}</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-emerald-400 font-medium">Wins: </span>
                      <span className="text-white/80">{tracker.dailyWins}</span>
                    </div>
                    <div>
                      <span className="text-amber-400 font-medium">Fix: </span>
                      <span className="text-white/80">{tracker.tomorrowFix}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
