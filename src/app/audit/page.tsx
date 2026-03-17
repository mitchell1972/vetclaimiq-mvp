'use client';
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { conditions, calculateCombinedRating, getCompensation } from '@/data/conditions';
import { Search, TrendingUp, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';

interface AuditCondition {
  id: string;
  name: string;
  currentRating: number;
  suggestedRating: number;
  reason: string;
}

export default function AuditPage() {
  const [userConditions, setUserConditions] = useState<{id:string;name:string;rating:number}[]>([
    { id: 'ptsd', name: 'PTSD', rating: 50 },
    { id: 'back-pain', name: 'Lumbosacral Strain', rating: 20 },
    { id: 'tinnitus', name: 'Tinnitus', rating: 10 },
    { id: 'knee-left', name: 'Left Knee Condition', rating: 10 },
  ]);
  const [hasRun, setHasRun] = useState(false);
  const [addId, setAddId] = useState('');

  const auditResults: AuditCondition[] = [
    { id: 'ptsd', name: 'PTSD', currentRating: 50, suggestedRating: 70, reason: 'Your symptoms (sleep disturbance, hypervigilance, social withdrawal) typically warrant a 70% rating under 38 CFR § 4.130, DC 9411. Many veterans with similar symptom profiles are rated at 70%.' },
    { id: 'back-pain', name: 'Lumbosacral Strain', currentRating: 20, suggestedRating: 40, reason: 'If you experience flare-ups causing additional limitation of motion, or forward flexion of 30 degrees or less, you may qualify for 40% under DC 5237.' },
    { id: 'knee-left', name: 'Left Knee Condition', currentRating: 10, suggestedRating: 20, reason: 'If you have both limitation of flexion and instability, you may qualify for separate ratings under DCs 5260 and 5257.' },
  ];

  const currentRatings = userConditions.map(c => c.rating);
  const currentCombined = calculateCombinedRating(currentRatings);
  const currentComp = getCompensation(currentCombined);

  const potentialRatings = userConditions.map(c => {
    const audit = auditResults.find(a => a.id === c.id);
    return audit ? audit.suggestedRating : c.rating;
  });
  const potentialCombined = calculateCombinedRating(potentialRatings);
  const potentialComp = getCompensation(potentialCombined);
  const monthlyIncrease = potentialComp - currentComp;

  const addCondition = () => {
    if (!addId) return;
    const cond = conditions.find(c => c.id === addId);
    if (cond && !userConditions.find(s => s.id === addId)) {
      setUserConditions([...userConditions, { id: cond.id, name: cond.name, rating: cond.commonRatings[0] }]);
      setAddId('');
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3"><Search className="text-blue-600" /> Am I Underrated?</h1>
          <p className="text-slate-500 mt-1">Analyze your current ratings to find potential missed compensation</p>
        </div>

        {!hasRun ? (
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="font-bold text-slate-900 mb-4">Enter Your Current Conditions & Ratings</h2>
              <div className="space-y-3">
                {userConditions.map(c => (
                  <div key={c.id} className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                    <span className="flex-1 font-medium text-slate-900">{c.name}</span>
                    <select value={c.rating} onChange={e => setUserConditions(userConditions.map(u => u.id === c.id ? {...u, rating: Number(e.target.value)} : u))} className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm">
                      {[0,10,20,30,40,50,60,70,80,90,100].map(r => <option key={r} value={r}>{r}%</option>)}
                    </select>
                    <button onClick={() => setUserConditions(userConditions.filter(u => u.id !== c.id))} className="text-red-400 hover:text-red-600 text-sm">Remove</button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 mt-4">
                <select value={addId} onChange={e => setAddId(e.target.value)} className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm">
                  <option value="">Add condition...</option>
                  {conditions.filter(c => !userConditions.find(u => u.id === c.id)).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <button onClick={addCondition} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm">Add</button>
              </div>
            </div>
            <button onClick={() => setHasRun(true)} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
              <Search size={20} /> Run Audit Analysis
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Before/After Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 text-center">
                <p className="text-sm text-slate-500 mb-1">Current Rating</p>
                <p className="text-4xl font-bold text-slate-900">{currentCombined}%</p>
                <p className="text-sm text-slate-500 mt-1">${currentComp.toFixed(2)}/mo</p>
              </div>
              <div className="flex items-center justify-center">
                <div className="bg-emerald-100 rounded-full p-3"><ArrowRight className="text-emerald-600" size={32} /></div>
              </div>
              <div className="bg-emerald-50 rounded-xl p-6 shadow-sm border border-emerald-200 text-center">
                <p className="text-sm text-emerald-600 mb-1">Potential Rating</p>
                <p className="text-4xl font-bold text-emerald-700">{potentialCombined}%</p>
                <p className="text-sm text-emerald-600 mt-1">${potentialComp.toFixed(2)}/mo</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-6 text-white text-center">
              <TrendingUp size={32} className="mx-auto mb-2" />
              <p className="text-emerald-100 text-sm">Potential Monthly Increase</p>
              <p className="text-4xl font-bold">+${monthlyIncrease.toFixed(2)}/mo</p>
              <p className="text-emerald-200 text-sm mt-1">That&apos;s +${(monthlyIncrease * 12).toFixed(2)} per year</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Detailed Findings</h2>
              {auditResults.map(a => (
                <div key={a.id} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <AlertTriangle className="text-amber-600" size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-slate-900">{a.name}</h3>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded">{a.currentRating}%</span>
                          <ArrowRight size={14} className="text-emerald-500" />
                          <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded font-bold">{a.suggestedRating}%</span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600">{a.reason}</p>
                    </div>
                  </div>
                </div>
              ))}
              {userConditions.filter(c => !auditResults.find(a => a.id === c.id)).map(c => (
                <div key={c.id} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="text-emerald-600" size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{c.name}</h3>
                      <p className="text-sm text-emerald-600">Appears to be properly rated at {c.rating}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => setHasRun(false)} className="w-full bg-slate-200 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-300 transition-colors">Re-run Audit with Different Conditions</button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
