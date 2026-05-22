"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { use } from 'react';

export default function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [client, setClient] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/clients/${resolvedParams.id}`)
      .then(res => res.json())
      .then(data => {
        setClient(data);
        setLoading(false);
      });
  }, [resolvedParams.id]);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const formData = new FormData(e.currentTarget);
    const body = {
      clientName: formData.get('clientName'),
      valueUSD: Number(formData.get('valueUSD')),
      status: formData.get('status'),
      description: formData.get('description')
    };

    try {
      const res = await fetch(`/api/clients/${resolvedParams.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) alert('Saved successfully!');
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-white/60">Loading...</div>;
  if (!client) return <div className="p-8 text-white/60">Client not found.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/clients" className="p-2 bg-white/[0.05] border-white/10 backdrop-blur-md hover:bg-white/10 rounded-md text-white/60 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-3xl font-bold text-white">Client Details</h1>
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1 text-white/80">Client Name</label>
                <input name="clientName" defaultValue={client.clientName} required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-3 rounded-lg border border-white/20 text-white focus:ring-2 focus:ring-white/20 outline-none" />
              </div>
              <div>
                <label className="block text-sm mb-1 text-white/80">Value (USD)</label>
                <input name="valueUSD" type="number" defaultValue={client.valueUSD} required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-3 rounded-lg border border-white/20 text-white focus:ring-2 focus:ring-white/20 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1 text-white/80">Status</label>
              <select name="status" defaultValue={client.status} className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-3 rounded-lg border border-white/20 text-white focus:ring-2 focus:ring-white/20 outline-none">
                <option value="Pitching">Pitching</option>
                <option value="In Progress">In Progress</option>
                <option value="Delivered">Delivered</option>
                <option value="Retainer">Retainer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1 text-white/80">Project Description / Notes</label>
              <textarea name="description" defaultValue={client.description || ''} className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20 text-white/90 min-h-[300px] focus:ring-2 focus:ring-white/20 outline-none" placeholder="Project scope, deliverables, important notes..."></textarea>
            </div>
            <div className="flex justify-end">
              <button disabled={saving} type="submit" className="flex items-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50">
                <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Details'}
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
