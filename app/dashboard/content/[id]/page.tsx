"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { use } from 'react';

export default function ContentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/content/${resolvedParams.id}`)
      .then(res => res.json())
      .then(data => {
        setContent(data);
        setLoading(false);
      });
  }, [resolvedParams.id]);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const formData = new FormData(e.currentTarget);
    const body = {
      title: formData.get('title'),
      script: formData.get('script')
    };

    try {
      const res = await fetch(`/api/content/${resolvedParams.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        alert('Saved successfully!');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-white/60">Loading...</div>;
  if (!content) return <div className="p-8 text-white/60">Content not found.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/content" className="p-2 bg-white/[0.05] border-white/10 backdrop-blur-md hover:bg-white/10 rounded-md text-white/60 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-3xl font-bold text-white">Edit Script</h1>
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm mb-1 text-white/80">Title</label>
              <input name="title" defaultValue={content.title} required className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-3 rounded-lg border border-white/20 text-white font-medium focus:ring-2 focus:ring-white/20 outline-none" />
            </div>
            <div>
              <label className="block text-sm mb-1 text-white/80">Video Script / Outline</label>
              <textarea name="script" defaultValue={content.script || ''} className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20 text-white/90 min-h-[500px] focus:ring-2 focus:ring-white/20 outline-none font-mono text-sm leading-relaxed" placeholder="Write your hook, body, and CTA here..."></textarea>
            </div>
            <div className="flex justify-end">
              <button disabled={saving} type="submit" className="flex items-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50">
                <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Script'}
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
