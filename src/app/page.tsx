'use client';
import DashboardLayout from '@/components/DashboardLayout';
import Link from 'next/link';
import { Calculator, Search, GitBranch, TrendingUp, DollarSign, Award, ArrowRight, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome back, John</h1>
          <p className="text-slate-500 mt-1">Here&apos;s your VA disability rating overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center"><Award className="text-emerald-600" size={24} /></div>
              <div><p className="text-sm text-slate-500">Current Rating</p><p className="text-2xl font-bold text-slate-900">70%</p></div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center"><DollarSign className="text-blue-600" size={24} /></div>
              <div><p className="text-sm text-slate-500">Monthly Comp.</p><p className="text-2xl font-bold text-slate-900">$1,716</p></div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center"><TrendingUp className="text-amber-600" size={24} /></div>
              <div><p className="text-sm text-slate-500">Potential Rating</p><p className="text-2xl font-bold text-emerald-600">90%</p></div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center"><AlertTriangle className="text-red-600" size={24} /></div>
              <div><p className="text-sm text-slate-500">Missed Claims</p><p className="text-2xl font-bold text-red-600">3</p></div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-6 text-white">
          <div className="flex items-start gap-4">
            <AlertTriangle size={24} className="mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg">You may be underrated!</h3>
              <p className="text-emerald-100 mt-1">Based on your conditions, our audit suggests you could qualify for a 90% combined rating — an increase of $525.63/month.</p>
              <Link href="/audit/" className="inline-flex items-center gap-2 mt-3 bg-white text-emerald-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-50 transition-colors">Run Full Audit <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/calculator/" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-emerald-300 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center mb-4 group-hover:bg-emerald-200 transition-colors"><Calculator className="text-emerald-600" size={24} /></div>
              <h3 className="font-bold text-slate-900 mb-1">Rating Calculator</h3>
              <p className="text-sm text-slate-500">Calculate your combined VA disability rating using the official VA math formula.</p>
              <span className="inline-flex items-center gap-1 mt-3 text-emerald-600 text-sm font-medium">Open Tool <ArrowRight size={14} /></span>
            </Link>
            <Link href="/audit/" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-300 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors"><Search className="text-blue-600" size={24} /></div>
              <h3 className="font-bold text-slate-900 mb-1">Am I Underrated?</h3>
              <p className="text-sm text-slate-500">Analyze your ratings to find potential missed opportunities and compensation increases.</p>
              <span className="inline-flex items-center gap-1 mt-3 text-blue-600 text-sm font-medium">Run Audit <ArrowRight size={14} /></span>
            </Link>
            <Link href="/secondary/" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-purple-300 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors"><GitBranch className="text-purple-600" size={24} /></div>
              <h3 className="font-bold text-slate-900 mb-1">Secondary Conditions</h3>
              <p className="text-sm text-slate-500">Discover secondary conditions linked to your current service-connected disabilities.</p>
              <span className="inline-flex items-center gap-1 mt-3 text-purple-600 text-sm font-medium">Explore <ArrowRight size={14} /></span>
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Your Rated Conditions</h2>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Condition</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase hidden sm:table-cell">Category</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Rating</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: 'PTSD', category: 'Mental Health', rating: 50, status: 'May be underrated' },
                  { name: 'Lumbosacral Strain', category: 'Musculoskeletal', rating: 20, status: 'Properly rated' },
                  { name: 'Tinnitus', category: 'Hearing', rating: 10, status: 'Max rating' },
                  { name: 'Left Knee Condition', category: 'Musculoskeletal', rating: 10, status: 'May be underrated' },
                ].map((c, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{c.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-500 hidden sm:table-cell">{c.category}</td>
                    <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">{c.rating}%</span></td>
                    <td className="px-6 py-4 text-sm hidden md:table-cell">
                      {c.status === 'May be underrated' ? <span className="text-amber-600 font-medium">⚠ {c.status}</span> : c.status === 'Max rating' ? <span className="text-slate-500">✓ {c.status}</span> : <span className="text-emerald-600">✓ {c.status}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
