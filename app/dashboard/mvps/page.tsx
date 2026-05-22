"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Hammer, Rocket, Search, LineChart, Trash2, Edit } from 'lucide-react';
import { clsx } from 'clsx';
import Link from 'next/link';

export default function MVPsPage() {
  const [mvps, setMvps] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const fetchMVPs = async () => {
    try {
      const res = await fetch('/api/mvps');
      if (res.ok) {
        const data = await res.json();
        setMvps(data);
      }
    } catch (error) {
      console.error('Failed to fetch', error);
    }
  };

  useEffect(() => {
    fetchMVPs();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this MVP?')) return;
    try {
      const res = await fetch(`/api/mvps/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMvps(prev => prev.filter(m => m._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete', error);
    }
  };

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const techStack = formData.get('techStack')?.toString().split(',').map(s => s.trim()) || [];
    const body = {
      projectName: formData.get('projectName'),
      problemSolved: formData.get('problemSolved'),
      techStack,
      status: formData.get('status'),
    };

    try {
      const res = await fetch('/api/mvps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        setShowModal(false);
        fetchMVPs();
      }
    } catch (error) {
      console.error('Failed to save', error);
    }
  };

  const statusConfig: Record<string, { icon: any, color: string }> = {
    'Scoping': { icon: Search, color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' },
    'Building': { icon: Hammer, color: 'text-white/80 bg-blue-400/10 border-blue-400/20' },
    'Launched': { icon: Rocket, color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' },
    'Evaluating': { icon: LineChart, color: 'text-purple-400 bg-purple-400/10 border-purple-400/20' },
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
          MVP Forge
        </h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> New MVP
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {mvps.length === 0 ? (
          <div className="col-span-full text-center text-white/50 py-8">No MVPs found. Start forging!</div>
        ) : mvps.map((mvp) => {
          const StatusIcon = statusConfig[mvp.status]?.icon || Search;
          const statusColor = statusConfig[mvp.status]?.color || statusConfig['Scoping'].color;
          return (
            <Card key={mvp._id} className="flex flex-col group hover:border-zinc-600 transition-colors relative">
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link href={`/dashboard/mvps/${mvp._id}`} className="p-1.5 bg-white/[0.05] border-white/10 backdrop-blur-md text-white/60 hover:text-white/80 hover:bg-white/10 rounded-md">
                  <Edit className="w-4 h-4" />
                </Link>
                <button onClick={() => handleDelete(mvp._id)} className="p-1.5 bg-white/[0.05] border-white/10 backdrop-blur-md text-white/60 hover:text-red-400 hover:bg-white/10 rounded-md">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <CardHeader className="pb-4 pr-20">
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl text-white group-hover:text-white/80 transition-colors">
                    {mvp.projectName}
                  </CardTitle>
                  <span className={clsx("flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border", statusColor)}>
                    <StatusIcon className="w-3.5 h-3.5" />
                    {mvp.status}
                  </span>
                </div>
                <p className="text-sm text-white/60 line-clamp-2">
                  {mvp.problemSolved}
                </p>
              </CardHeader>
              <CardContent className="mt-auto pt-4 border-t border-white/5">
                <div className="flex flex-wrap gap-2">
                  {mvp.techStack.map((tech: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-white/[0.05] border-white/10 backdrop-blur-md text-white/80 rounded text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white/[0.02] backdrop-blur-xl border-white/10 border border-white/10 rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add MVP</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-white/80">Project Name</label>
                <input name="projectName" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 text-white/80">Problem Solved</label>
                <textarea name="problemSolved" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white"></textarea>
              </div>
              <div>
                <label className="block text-sm mb-1 text-white/80">Tech Stack (comma separated)</label>
                <input name="techStack" placeholder="Next.js, Tailwind, MongoDB" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 text-white/80">Status</label>
                <select name="status" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white">
                  {Object.keys(statusConfig).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-white/80 hover:text-white">Cancel</button>
                <button type="submit" className="bg-zinc-100 px-4 py-2 rounded text-black hover:bg-white">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
