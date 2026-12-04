import React, { useState } from 'react';
import { 
  X, MapPin, ExternalLink, Phone, Mail, Award, ShieldCheck, 
  IndianRupee, Building2, CheckCircle2, TrendingUp, Sparkles, Plus, Check
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { CATEGORIES, BRANCHES } from '../data/kcetData';

export default function CollegeDetailModal({ 
  college, 
  onClose,
  onAddToOptionEntry,
  savedOptions
}) {
  const [selectedBranch, setSelectedBranch] = useState(college.cutoffs[0]?.branch || 'CS');
  const [selectedCategory, setSelectedCategory] = useState('GM');

  if (!college) return null;

  // Prepare Recharts history data for selected branch
  const cutoffObj = college.cutoffs.find(c => c.branch === selectedBranch);
  const chartData = cutoffObj?.history ? [
    { year: '2023', Cutoff: cutoffObj.history[2023] || cutoffObj.round1.GM },
    { year: '2024', Cutoff: cutoffObj.history[2024] || cutoffObj.round1.GM },
    { year: '2025', Cutoff: cutoffObj.history[2025] || cutoffObj.round1.GM }
  ] : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] glass-panel rounded-3xl border border-slate-700/80 shadow-2xl overflow-y-auto flex flex-col my-auto">
        
        {/* Modal Header */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-extrabold text-lg shadow-lg">
              {college.code}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-semibold">
                  KEA Code: {college.code}
                </span>
                {college.nirf && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
                    NIRF Rank #{college.nirf}
                  </span>
                )}
                {college.naac && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold">
                    NAAC Grade {college.naac}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{college.name}</h2>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                <span>{college.location}, Karnataka</span>
                <span>• Est. {college.established}</span>
                <span>• {college.type}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <span className="text-xs text-slate-400 uppercase font-semibold">Average Package</span>
              <div className="text-xl font-black text-emerald-400 mt-1">{college.avgPackage}</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <span className="text-xs text-slate-400 uppercase font-semibold">Highest Package</span>
              <div className="text-xl font-black text-indigo-400 mt-1">{college.highestPackage}</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <span className="text-xs text-slate-400 uppercase font-semibold">KCET Govt Quota Fee</span>
              <div className="text-xl font-black text-amber-300 mt-1">{college.feeGovt}</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <span className="text-xs text-slate-400 uppercase font-semibold">Management Quota Fee</span>
              <div className="text-xl font-black text-slate-300 mt-1">{college.feeManagement}</div>
            </div>
          </div>

          {/* Cutoff Trend Line Chart */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-indigo-400" />
                  Multi-Year KCET Cutoff Trend Analysis
                </h3>
                <p className="text-xs text-slate-400">Historical Round 1 Cutoff ranks (GM category)</p>
              </div>

              {/* Branch Selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-medium">Select Branch:</span>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs font-bold text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                >
                  {college.cutoffs.map(c => {
                    const bInfo = BRANCHES.find(b => b.code === c.branch) || {};
                    return (
                      <option key={c.branch} value={c.branch}>
                        {bInfo.icon} {c.branch}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            <div className="h-56 w-full pt-4">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="year" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" reversed domain={['dataMin - 200', 'dataMax + 200']} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#475569', borderRadius: '12px' }} 
                      labelStyle={{ color: '#818cf8', fontWeight: 'bold' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="Cutoff" 
                      stroke="#818cf8" 
                      strokeWidth={3}
                      dot={{ fill: '#818cf8', r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-500">
                  Trend data unavailable for this branch
                </div>
              )}
            </div>
          </div>

          {/* Branch-wise Cutoff Breakdown Table */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white">Branch-wise Round 1 Cutoff Matrix</h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-900 text-slate-400 font-bold uppercase border-b border-slate-800">
                    <th className="py-3 px-4">Branch Code & Name</th>
                    <th className="py-3 px-4">GM</th>
                    <th className="py-3 px-4">2AG</th>
                    <th className="py-3 px-4">3AG</th>
                    <th className="py-3 px-4">SCG</th>
                    <th className="py-3 px-4">STG</th>
                    <th className="py-3 px-4">SNQ</th>
                    <th className="py-3 px-4 text-right">Option Entry</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {college.cutoffs.map((cutoffObj) => {
                    const bInfo = BRANCHES.find(b => b.code === cutoffObj.branch) || {};
                    const r1 = cutoffObj.round1 || {};
                    const optionId = `${college.id}-${cutoffObj.branch}`;
                    const isSaved = savedOptions.some(opt => opt.id === optionId);

                    return (
                      <tr key={cutoffObj.branch} className="hover:bg-slate-800/40">
                        <td className="py-3 px-4 font-semibold text-white">
                          <span className="mr-1.5">{bInfo.icon}</span>
                          <span className="text-indigo-300 font-bold">{cutoffObj.branch}</span> - {bInfo.name || cutoffObj.branch}
                        </td>
                        <td className="py-3 px-4 text-indigo-300 font-bold">{r1.GM ? r1.GM.toLocaleString() : '-'}</td>
                        <td className="py-3 px-4 text-slate-300">{r1['2AG'] ? r1['2AG'].toLocaleString() : '-'}</td>
                        <td className="py-3 px-4 text-slate-300">{r1['3AG'] ? r1['3AG'].toLocaleString() : '-'}</td>
                        <td className="py-3 px-4 text-slate-300">{r1.SCG ? r1.SCG.toLocaleString() : '-'}</td>
                        <td className="py-3 px-4 text-slate-300">{r1.STG ? r1.STG.toLocaleString() : '-'}</td>
                        <td className="py-3 px-4 text-amber-300">{r1.SNQ ? r1.SNQ.toLocaleString() : '-'}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => onAddToOptionEntry({
                              id: optionId,
                              college,
                              branchCode: cutoffObj.branch,
                              branchName: bInfo.name || cutoffObj.branch,
                              branchIcon: bInfo.icon || '🎓',
                              cutoffRank: r1.GM || 0,
                              category: 'GM',
                              chanceType: 'SELECTED',
                              chanceScore: 100
                            })}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                              isSaved
                                ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                            }`}
                          >
                            {isSaved ? 'Added' : '+ Option'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Campus Facilities */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white">Campus Highlights & Facilities</h3>
            <div className="flex flex-wrap gap-2">
              {college.facilities.map((fac, idx) => (
                <span 
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                  {fac}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-4 text-slate-300">
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                {college.phone}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                {college.email}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <a
                href={`https://www.google.com/search?q=${encodeURIComponent(college.name + ' KCET cutoff')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition-colors shadow-lg"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>Explore on Google</span>
              </a>
              <a
                href={college.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors shadow-lg"
              >
                <span>Visit Official Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
