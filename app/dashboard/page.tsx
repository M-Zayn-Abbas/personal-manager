"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Target, DollarSign, Activity, Video } from 'lucide-react';

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [trackers, setTrackers] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [contents, setContents] = useState<any[]>([]);

  useEffect(() => {
    setMounted(true);
    fetch('/api/tracker').then(res => res.json()).then(data => {
      if(Array.isArray(data)) setTrackers(data);
    }).catch(console.error);

    fetch('/api/clients').then(res => res.json()).then(data => {
      if(Array.isArray(data)) setClients(data);
    }).catch(console.error);

    fetch('/api/content').then(res => res.json()).then(data => {
      if(Array.isArray(data)) setContents(data);
    }).catch(console.error);
  }, []);

  if (!mounted) return null;

  // Calculate totals
  const totalOutreaches = trackers.reduce((sum, t) => sum + (t.outreachCount || 0), 0);
  const totalRevenue = clients.reduce((sum, c) => sum + (c.valueUSD || 0), 0);
  const totalConnects = trackers.reduce((sum, t) => sum + (t.connectsSpent || 0), 0);

  // Calculate Videos Posted this Month
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const videosThisMonth = contents.filter(c => {
    if (c.status !== 'Published') return false;
    const date = new Date(c.updatedAt || c.createdAt);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  }).length;

  // Format data for chart (last 30 days)
  const chartData = [...trackers].reverse().map(t => ({
    name: new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    outreachCount: t.outreachCount,
    hoursWorked: t.hoursWorked
  }));

  const OUTREACH_GOAL = 900;
  const REVENUE_GOAL = 3000;
  const CONNECTS_BUDGET = 20000;
  const VIDEO_GOAL = 15;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-white tracking-tight">
        Analytics Overview
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI Cards */}
        <Card className="bg-white/[0.02] backdrop-blur-xl border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/60">Total Outreaches</CardTitle>
            <Target className="h-4 w-4 text-white" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{totalOutreaches} / {OUTREACH_GOAL}</div>
            <p className="text-xs text-white/50 mt-1">Goal completion: {Math.min(100, Math.round((totalOutreaches / OUTREACH_GOAL) * 100))}%</p>
            <div className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md h-1.5 rounded-full mt-3">
              <div className="bg-white h-1.5 rounded-full transition-all" style={{ width: `${Math.min(100, (totalOutreaches / OUTREACH_GOAL) * 100)}%` }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/[0.02] backdrop-blur-xl border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/60">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">${totalRevenue.toLocaleString()} / ${REVENUE_GOAL.toLocaleString()}</div>
            <p className="text-xs text-white/50 mt-1">Goal completion: {Math.min(100, Math.round((totalRevenue / REVENUE_GOAL) * 100))}%</p>
            <div className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md h-1.5 rounded-full mt-3">
              <div className="bg-emerald-400 h-1.5 rounded-full transition-all" style={{ width: `${Math.min(100, (totalRevenue / REVENUE_GOAL) * 100)}%` }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/[0.02] backdrop-blur-xl border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/60">Connects Spent</CardTitle>
            <Activity className="h-4 w-4 text-rose-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{totalConnects.toLocaleString()} / {(CONNECTS_BUDGET/1000).toFixed(0)}k PKR</div>
            <p className="text-xs text-white/50 mt-1">Budget used: {Math.min(100, Math.round((totalConnects / CONNECTS_BUDGET) * 100))}%</p>
            <div className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md h-1.5 rounded-full mt-3">
              <div className="bg-rose-400 h-1.5 rounded-full transition-all" style={{ width: `${Math.min(100, (totalConnects / CONNECTS_BUDGET) * 100)}%` }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/[0.02] backdrop-blur-xl border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/60">Videos Posted (Month)</CardTitle>
            <Video className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{videosThisMonth} / {VIDEO_GOAL}</div>
            <p className="text-xs text-white/50 mt-1">Goal completion: {Math.min(100, Math.round((videosThisMonth / VIDEO_GOAL) * 100))}%</p>
            <div className="w-full bg-white/[0.05] border-white/10 backdrop-blur-md h-1.5 rounded-full mt-3">
              <div className="bg-purple-400 h-1.5 rounded-full transition-all" style={{ width: `${Math.min(100, (videosThisMonth / VIDEO_GOAL) * 100)}%` }}></div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card className="h-[400px] bg-white/[0.02] backdrop-blur-xl border-white/10">
          <CardHeader>
            <CardTitle className="text-lg text-white font-semibold">Outreach & Productivity Trends</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                  <XAxis dataKey="name" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="left" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="right" orientation="right" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '8px' }}
                    itemStyle={{ color: '#fafafa' }}
                  />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="outreachCount" name="Outreaches" stroke="#fafafa" strokeWidth={2} dot={{ r: 4, fill: '#09090b', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  <Line yAxisId="right" type="monotone" dataKey="hoursWorked" name="Hours Worked" stroke="#10b981" strokeWidth={2} dot={{ r: 4, fill: '#09090b', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-white/50">No data available to display chart</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
