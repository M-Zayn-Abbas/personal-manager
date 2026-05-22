"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { clsx } from 'clsx';

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);

  const fetchTasks = async () => {
    try {
      const res = await fetch('/api/tasks');
      if (res.ok) {
        const data = await res.json();
        setTasks(data);
      }
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const body = { text: formData.get('text'), completed: false };

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        (e.target as HTMLFormElement).reset();
        fetchTasks();
      }
    } catch (error) {
      console.error('Failed to add task', error);
    }
  };

  const toggleComplete = async (task: any) => {
    const newStatus = !task.completed;
    setTasks(prev => prev.map(t => t._id === task._id ? { ...t, completed: newStatus } : t));

    try {
      await fetch(`/api/tasks/${task._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: newStatus })
      });
    } catch (error) {
      console.error('Failed to update task', error);
      fetchTasks();
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setTasks(prev => prev.filter(t => t._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete', error);
    }
  };

  const pending = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
        Daily Tasks
      </h1>

      <Card className="bg-white/[0.02] backdrop-blur-xl border-white/10">
        <CardContent className="p-6">
          <form onSubmit={handleAdd} className="flex gap-4">
            <input name="text" required placeholder="What needs to be done?" className="flex-1 bg-white/[0.05] border-white/10 backdrop-blur-md p-3 rounded-lg border border-white/20 text-white focus:ring-2 focus:ring-white/20 outline-none transition-all" />
            <button type="submit" className="flex items-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 px-6 py-3 rounded-lg font-bold transition-colors">
              <Plus className="w-5 h-5" /> Add
            </button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {pending.map(task => (
          <div key={task._id} className="group flex items-center justify-between p-4 bg-white/[0.02] backdrop-blur-xl border border-white/10 hover:bg-white/[0.02] backdrop-blur-sm border-white/10 rounded-xl border border-white/10 transition-all">
            <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => toggleComplete(task)}>
              <Circle className="w-6 h-6 text-white/50 group-hover:text-white/80 transition-colors" />
              <span className="text-lg text-white/90">{task.text}</span>
            </div>
            <button onClick={() => handleDelete(task._id)} className="text-zinc-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 p-2">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}

        {completed.length > 0 && (
          <div className="pt-8">
            <h3 className="text-white/50 font-medium mb-4 flex items-center gap-2">Completed <span className="bg-white/[0.05] border-white/10 backdrop-blur-md text-xs px-2 py-0.5 rounded-full">{completed.length}</span></h3>
            <div className="space-y-3">
              {completed.map(task => (
                <div key={task._id} className="group flex items-center justify-between p-4 bg-white/[0.01] backdrop-blur-md border border-white/5 rounded-xl border border-white/5 transition-all opacity-60 hover:opacity-100">
                  <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => toggleComplete(task)}>
                    <CheckCircle2 className="w-6 h-6 text-white/50" />
                    <span className="text-lg text-white/50 line-through">{task.text}</span>
                  </div>
                  <button onClick={() => handleDelete(task._id)} className="text-zinc-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 p-2">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
