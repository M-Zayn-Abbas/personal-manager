"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, CheckCircle2, Circle, Trash2, Edit } from 'lucide-react';
import { clsx } from 'clsx';
import Link from 'next/link';

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const fetchClients = async () => {
    try {
      const res = await fetch('/api/clients');
      if (res.ok) {
        const data = await res.json();
        setClients(data);
      }
    } catch (error) {
      console.error('Failed to fetch clients', error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this client?')) return;
    try {
      const res = await fetch(`/api/clients/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setClients(prev => prev.filter(c => c._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete', error);
    }
  };

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const body = {
      clientName: formData.get('clientName'),
      leadSource: formData.get('leadSource'),
      valueUSD: Number(formData.get('valueUSD')),
      frontendDev: formData.get('frontendDev'),
      backendDev: formData.get('backendDev'),
      status: formData.get('status'),
      maintenanceHandedOff: formData.get('maintenanceHandedOff') === 'true'
    };

    try {
      const res = await fetch('/api/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        setShowModal(false);
        fetchClients();
      }
    } catch (error) {
      console.error('Failed to save', error);
    }
  };

  const statusColors: Record<string, string> = {
    'Pitching': 'text-amber-400 bg-amber-400/10',
    'In Progress': 'text-white/80 bg-blue-400/10',
    'Delivered': 'text-emerald-400 bg-emerald-400/10',
    'Retainer': 'text-purple-400 bg-purple-400/10',
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
          Client & Delegation Hub
        </h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Add Client
        </button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Client Roster</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-white/60 uppercase bg-white/[0.02] backdrop-blur-sm border-white/10">
                <tr>
                  <th className="px-6 py-4 font-medium">Client</th>
                  <th className="px-6 py-4 font-medium">Value (USD)</th>
                  <th className="px-6 py-4 font-medium">Frontend</th>
                  <th className="px-6 py-4 font-medium">Backend</th>
                  <th className="px-6 py-4 font-medium">Maintenance</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {clients.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-white/50">No active clients yet.</td>
                  </tr>
                ) : clients.map((client) => (
                  <tr key={client._id} className="hover:bg-white/[0.05] border-white/10 backdrop-blur-md/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{client.clientName}</div>
                      <div className="text-xs text-white/50 mt-1">{client.leadSource}</div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-emerald-400">
                      ${client.valueUSD.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={clsx("px-2 py-1 rounded-md text-xs font-medium", client.frontendDev === 'Me' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-zinc-700 text-white/80')}>
                        {client.frontendDev}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={clsx("px-2 py-1 rounded-md text-xs font-medium", client.backendDev === 'Me' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-zinc-700 text-white/80')}>
                        {client.backendDev}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {client.maintenanceHandedOff ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-zinc-600" />
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={clsx("px-2.5 py-1 rounded-full text-xs font-medium border border-current/20", statusColors[client.status])}>
                        {client.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right flex items-center justify-end gap-3">
                      <Link href={`/dashboard/clients/${client._id}`} className="text-white/60 hover:text-white/80">
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button onClick={() => handleDelete(client._id)} className="text-white/60 hover:text-red-400">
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
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white/[0.02] backdrop-blur-xl border-white/10 border border-white/10 rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add Client</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-white/80">Client Name</label>
                <input name="clientName" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1 text-white/80">Lead Source</label>
                  <select name="leadSource" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white">
                    <option value="Direct EU/AUS">Direct EU/AUS</option>
                    <option value="Upwork">Upwork</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-1 text-white/80">Value (USD)</label>
                  <input name="valueUSD" type="number" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1 text-white/80">Frontend</label>
                  <select name="frontendDev" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white">
                    <option value="Me">Me</option>
                    <option value="Zain">Zain</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-1 text-white/80">Backend</label>
                  <select name="backendDev" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white">
                    <option value="Me">Me</option>
                    <option value="Annie">Annie</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1 text-white/80">Status</label>
                  <select name="status" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white">
                    <option value="Pitching">Pitching</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Retainer">Retainer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-1 text-white/80">Maintenance</label>
                  <select name="maintenanceHandedOff" required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-2 rounded border border-white/20 text-white">
                    <option value="false">Not Handed Off</option>
                    <option value="true">Handed Off</option>
                  </select>
                </div>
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
