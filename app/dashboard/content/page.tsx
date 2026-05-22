"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Trash2, FileText } from 'lucide-react';
import { clsx } from 'clsx';
import Link from 'next/link';

const STATUS_COLUMNS = ['Ideation', 'Scripted', 'Shooting', 'Editing', 'Published'];

export default function ContentPage() {
  const [contents, setContents] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const fetchContent = async () => {
    try {
      const res = await fetch('/api/content');
      if (res.ok) {
        const data = await res.json();
        setContents(data);
      }
    } catch (error) {
      console.error('Failed to fetch', error);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const body = {
      title: formData.get('title'),
      platform: formData.get('platform'),
      language: formData.get('language'),
      status: formData.get('status'),
    };

    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        setShowModal(false);
        fetchContent();
      }
    } catch (error) {
      console.error('Failed to save', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this content?')) return;
    try {
      const res = await fetch(`/api/content/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setContents(prev => prev.filter(c => c._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete', error);
    }
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('contentId', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, newStatus: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('contentId');
    if (!id) return;

    setContents(prev => prev.map(c => c._id === id ? { ...c, status: newStatus } : c));

    try {
      await fetch(`/api/content/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (error) {
      console.error('Failed to update status', error);
      fetchContent(); // revert on fail
    }
  };

  const platformColors: Record<string, string> = {
    'Devketers': 'bg-white/5 text-white/80 border-white/10',
    'Freelance': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'Personal Journey': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    'Sunday Detour': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  };

  return (
    <div className="space-y-6 relative h-full flex flex-col">
      <div className="flex justify-between items-center shrink-0">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
          Content Kanban
        </h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> New Idea
        </button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-4 flex-1 items-start min-h-[500px]">
        {STATUS_COLUMNS.map(status => (
          <div 
            key={status} 
            className="flex-1 min-w-[280px] bg-white/[0.01] backdrop-blur-md border border-white/5 rounded-xl p-4 flex flex-col h-full border border-white/5"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, status)}
          >
            <div className="flex items-center justify-between mb-4 shrink-0">
              <h3 className="font-semibold text-white/80">{status}</h3>
              <span className="text-xs bg-white/[0.05] border-white/10 backdrop-blur-md text-white/60 px-2 py-1 rounded-full">
                {contents.filter(c => c.status === status).length}
              </span>
            </div>
            
            <div className="space-y-3 flex-1 overflow-y-auto min-h-[100px]">
              {contents.filter(c => c.status === status).map(content => (
                <div 
                  key={content._id} 
                  draggable 
                  onDragStart={(e) => handleDragStart(e, content._id)}
                >
                  <Card className="cursor-grab active:cursor-grabbing hover:border-zinc-600 transition-colors bg-white/[0.03] backdrop-blur-md border-white/10">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start gap-2 mb-3">
                        <Link href={`/dashboard/content/${content._id}`} className="font-medium text-white text-sm hover:text-white/80 transition-colors flex-1">
                          {content.title}
                        </Link>
                        <button onClick={() => handleDelete(content._id)} className="text-white/50 hover:text-red-400 transition-colors shrink-0">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2 items-center justify-between mt-auto">
                        <div className="flex flex-wrap gap-2">
                          <span className={clsx("text-[10px] px-2 py-1 rounded-full border", platformColors[content.platform] || 'bg-zinc-700 text-white/80')}>
                            {content.platform}
                          </span>
                          <span className="text-[10px] px-2 py-1 rounded-full border bg-white/[0.05] border-white/10 backdrop-blur-md border-white/20 text-white/60">
                            {content.language}
                          </span>
                        </div>
                        <Link href={`/dashboard/content/${content._id}`} className="text-white/60 hover:text-white" title="Script details">
                          <FileText className="w-4 h-4" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white/[0.02] backdrop-blur-xl border-white/10 border border-white/10 rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add Content Idea</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-white/80">Title</label>
                <input name="title" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 text-white/80">Platform</label>
                <select name="platform" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white">
                  {Object.keys(platformColors).map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-1 text-white/80">Language</label>
                <select name="language" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white">
                  <option value="English">English</option>
                  <option value="Urdu">Urdu</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-1 text-white/80">Status</label>
                <select name="status" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white">
                  {STATUS_COLUMNS.map(s => <option key={s} value={s}>{s}</option>)}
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
