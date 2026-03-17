'use client';
import DashboardLayout from '@/components/DashboardLayout';
import { Settings, User, Bell, Shield, Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3"><Settings className="text-slate-600" /> Settings</h1>
          <p className="text-slate-500 mt-1">Manage your profile and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><User size={20} /> Profile Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-700 mb-1">First Name</label><input type="text" defaultValue="John" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label><input type="text" defaultValue="Doe" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-700 mb-1">Email</label><input type="email" defaultValue="john.doe@email.com" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-700 mb-1">Branch of Service</label>
                  <select className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"><option>Army</option><option>Navy</option><option>Air Force</option><option>Marines</option><option>Coast Guard</option><option>Space Force</option></select>
                </div>
                <div><label className="block text-sm font-medium text-slate-700 mb-1">Years of Service</label><input type="number" defaultValue="8" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-700 mb-1">Separation Date</label><input type="date" defaultValue="2020-06-15" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" /></div>
              </div>
              <button className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 flex items-center gap-2"><Save size={16} /> Save Changes</button>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><Bell size={20} /> Notifications</h2>
              <div className="space-y-4">
                {[
                  { label: 'Email rating change alerts', desc: 'Get notified when VA updates rating criteria', on: true },
                  { label: 'New secondary condition discoveries', desc: 'When new condition relationships are added', on: true },
                  { label: 'Weekly rating summary', desc: 'Receive a weekly summary of your claims status', on: false },
                ].map((n, i) => (
                  <div key={i} className="flex items-center justify-between py-2">
                    <div><p className="text-sm font-medium text-slate-900">{n.label}</p><p className="text-xs text-slate-500">{n.desc}</p></div>
                    <div className={`w-10 h-6 rounded-full flex items-center px-1 cursor-pointer transition-colors ${n.on ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'}`}>
                      <div className="w-4 h-4 bg-white rounded-full shadow" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><Shield size={20} /> Account</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Plan</span><span className="text-sm font-medium text-emerald-600">Premium</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Member since</span><span className="text-sm font-medium text-slate-900">Mar 2024</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-slate-600">Data exports</span><span className="text-sm font-medium text-slate-900">Enabled</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
