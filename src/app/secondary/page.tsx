'use client';
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { conditions, secondaryRelationships } from '@/data/conditions';
import { GitBranch, ArrowRight, Info, CheckCircle2 } from 'lucide-react';

export default function SecondaryPage() {
  const [selectedConditions, setSelectedConditions] = useState<string[]>(['ptsd', 'back-pain', 'tinnitus']);
  const [addId, setAddId] = useState('');

  const relevantRelationships = secondaryRelationships.filter(r => selectedConditions.includes(r.primaryId));

  const addCondition = () => {
    if (addId && !selectedConditions.includes(addId)) {
      setSelectedConditions([...selectedConditions, addId]);
      setAddId('');
    }
  };

  const confidenceColors = { High: 'bg-emerald-100 text-emerald-700 border-emerald-200', Medium: 'bg-amber-100 text-amber-700 border-amber-200', Low: 'bg-slate-100 text-slate-600 border-slate-200' };
  const confidenceDots = { High: 'bg-emerald-500', Medium: 'bg-amber-500', Low: 'bg-slate-400' };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3"><GitBranch className="text-purple-600" /> Secondary Conditions</h1>
          <p className="text-slate-500 mt-1">Discover conditions linked to your current service-connected disabilities</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="font-bold text-slate-900 mb-4">Your Primary Conditions</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedConditions.map(id => {
              const cond = conditions.find(c => c.id === id);
              return cond ? (
                <span key={id} className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-3 py-2 rounded-lg text-sm font-medium">
                  {cond.name}
                  <button onClick={() => setSelectedConditions(selectedConditions.filter(s => s !== id))} className="text-purple-400 hover:text-purple-600">×</button>
                </span>
              ) : null;
            })}
          </div>
          <div className="flex gap-2">
            <select value={addId} onChange={e => setAddId(e.target.value)} className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm">
              <option value="">Add a primary condition...</option>
              {conditions.filter(c => !selectedConditions.includes(c.id)).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <button onClick={addCondition} className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700">Add</button>
          </div>
        </div>

        {relevantRelationships.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Potential Secondary Conditions ({relevantRelationships.length})</h2>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1"><span className={`w-2 h-2 rounded-full ${confidenceDots.High}`} /> High</span>
                <span className="flex items-center gap-1"><span className={`w-2 h-2 rounded-full ${confidenceDots.Medium}`} /> Medium</span>
                <span className="flex items-center gap-1"><span className={`w-2 h-2 rounded-full ${confidenceDots.Low}`} /> Low</span>
              </div>
            </div>

            {selectedConditions.map(condId => {
              const cond = conditions.find(c => c.id === condId);
              const rels = relevantRelationships.filter(r => r.primaryId === condId);
              if (!cond || rels.length === 0) return null;
              return (
                <div key={condId} className="space-y-3">
                  <h3 className="font-bold text-slate-700 flex items-center gap-2 text-sm uppercase tracking-wide">
                    <div className="w-2 h-2 rounded-full bg-purple-500" /> From: {cond.name}
                  </h3>
                  {rels.map((r, i) => {
                    const alreadyClaimed = selectedConditions.includes(r.secondaryId);
                    return (
                      <div key={i} className={`bg-white rounded-xl p-6 shadow-sm border border-slate-200 ${alreadyClaimed ? 'opacity-60' : ''}`}>
                        <div className="flex items-start gap-4">
                          <div className="flex flex-col items-center gap-1 flex-shrink-0 pt-1">
                            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                              <ArrowRight className="text-purple-600" size={20} />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-bold text-slate-900">{r.secondaryName}</h4>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${confidenceColors[r.confidence]}`}>{r.confidence} Confidence</span>
                              {alreadyClaimed && (
                                <span className="flex items-center gap-1 text-xs text-emerald-600"><CheckCircle2 size={14} /> Already claimed</span>
                              )}
                            </div>
                            <p className="text-sm text-slate-600">{r.explanation}</p>
                            {!alreadyClaimed && (
                              <div className="mt-3 flex items-center gap-2">
                                <Info size={14} className="text-blue-500" />
                                <span className="text-xs text-blue-600">This condition could add to your combined rating if claimed as secondary to {r.primaryName}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 shadow-sm border border-slate-200 text-center">
            <GitBranch className="mx-auto text-slate-300 mb-4" size={48} />
            <p className="text-slate-500">Select primary conditions above to see potential secondary conditions</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
