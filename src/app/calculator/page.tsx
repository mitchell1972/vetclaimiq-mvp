'use client';
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { conditions, calculateCombinedRating, getCompensation } from '@/data/conditions';
import { Plus, Trash2, Calculator } from 'lucide-react';

interface UserCondition {
  id: string;
  name: string;
  rating: number;
}

export default function CalculatorPage() {
  const [selected, setSelected] = useState<UserCondition[]>([
    { id: 'ptsd', name: 'PTSD', rating: 50 },
    { id: 'back-pain', name: 'Lumbosacral Strain', rating: 20 },
    { id: 'tinnitus', name: 'Tinnitus', rating: 10 },
  ]);
  const [addId, setAddId] = useState('');

  const ratings = selected.map(s => s.rating);
  const combined = calculateCombinedRating(ratings);
  const compensation = getCompensation(combined);
  const simpleSum = ratings.reduce((a, b) => a + b, 0);

  const addCondition = () => {
    if (!addId) return;
    const cond = conditions.find(c => c.id === addId);
    if (cond && !selected.find(s => s.id === addId)) {
      setSelected([...selected, { id: cond.id, name: cond.name, rating: cond.commonRatings[Math.floor(cond.commonRatings.length / 2)] }]);
      setAddId('');
    }
  };

  const removeCondition = (id: string) => setSelected(selected.filter(s => s.id !== id));
  const updateRating = (id: string, rating: number) => setSelected(selected.map(s => s.id === id ? { ...s, rating } : s));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3"><Calculator className="text-emerald-600" /> VA Rating Calculator</h1>
          <p className="text-slate-500 mt-1">Calculate your combined disability rating using the official VA math formula</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="font-bold text-slate-900 mb-4">Your Conditions</h2>
              <div className="space-y-3">
                {selected.map(s => {
                  const cond = conditions.find(c => c.id === s.id);
                  return (
                    <div key={s.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{s.name}</p>
                        <p className="text-xs text-slate-500">{cond?.category}</p>
                      </div>
                      <select value={s.rating} onChange={e => updateRating(s.id, Number(e.target.value))} className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-900">
                        {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(r => (
                          <option key={r} value={r}>{r}%</option>
                        ))}
                      </select>
                      <button onClick={() => removeCondition(s.id)} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={18} /></button>
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-2 mt-4">
                <select value={addId} onChange={e => setAddId(e.target.value)} className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-700">
                  <option value="">Select a condition to add...</option>
                  {conditions.filter(c => !selected.find(s => s.id === c.id)).map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.category})</option>
                  ))}
                </select>
                <button onClick={addCondition} className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 flex items-center gap-2"><Plus size={16} /> Add</button>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-bold text-blue-900 mb-2">How VA Math Works</h3>
              <p className="text-sm text-blue-800">The VA doesn&apos;t simply add your ratings together. Instead, each rating is applied to your remaining &quot;healthy&quot; percentage. For example, a 50% and 30% rating: Start at 100% → 50% of 100 = 50 (remaining: 50%) → 30% of 50 = 15 → Combined: 65%, rounded to <strong>70%</strong>.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="font-bold text-slate-900 mb-4">Results</h2>
              <div className="text-center mb-6">
                <div className="relative w-40 h-40 mx-auto mb-4">
                  <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="#e2e8f0" strokeWidth="12" />
                    <circle cx="60" cy="60" r="52" fill="none" stroke="#10b981" strokeWidth="12" strokeDasharray={`${combined * 3.267} 326.7`} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-slate-900">{combined}%</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500">Combined Rating</p>
              </div>
              <div className="space-y-3 border-t border-slate-200 pt-4">
                <div className="flex justify-between text-sm"><span className="text-slate-500">Simple Sum</span><span className="text-slate-900 font-medium">{simpleSum}%</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-500">VA Combined</span><span className="text-emerald-600 font-bold text-lg">{combined}%</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-500">Monthly Compensation</span><span className="text-slate-900 font-bold text-lg">${compensation.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-500">Annual Compensation</span><span className="text-slate-900 font-medium">${(compensation * 12).toFixed(2)}</span></div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-3">2024 Rate Table</h3>
              <div className="space-y-1 text-xs">
                {Object.entries({10:171.23,20:338.49,30:524.31,40:755.28,50:1075.16,60:1361.88,70:1716.28,80:1995.01,90:2241.91,100:3737.85}).map(([r,v]) => (
                  <div key={r} className={`flex justify-between py-1 px-2 rounded ${Number(r)===combined?'bg-emerald-100 font-bold text-emerald-800':'text-slate-600'}`}>
                    <span>{r}%</span><span>${v.toFixed(2)}/mo</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
