import React from 'react';
import { 
  SlidersHorizontal, X, MapPin, Award, ShieldCheck, 
  IndianRupee, Building2, CheckCircle2, ArrowRight, ExternalLink
} from 'lucide-react';
import { BRANCHES } from '../data/kcetData';

export default function CollegeCompare({ 
  comparedColleges, 
  onRemoveCollege, 
  onSelectCollege,
  onOpenExplorer 
}) {
  if (comparedColleges.length === 0) {
    return (
      <div className="glass-panel p-12 rounded-3xl text-center max-w-xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
          <SlidersHorizontal className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white">No Colleges Selected for Comparison</h2>
        <p className="text-xs text-slate-400">
          Select up to 3 colleges from the College Predictor or Cutoff Explorer to compare them side-by-side on cutoffs, placements, NIRF ranking, and fees.
        </p>
        <button
          onClick={onOpenExplorer}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors shadow-lg shadow-indigo-600/20"
        >
          <span>Explore Colleges to Compare</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <SlidersHorizontal className="w-6 h-6 text-indigo-400" />
            College Side-by-Side Comparator
          </h1>
          <p className="text-xs text-slate-400">
            Comparing {comparedColleges.length} of 3 allowed colleges
          </p>
        </div>
        {comparedColleges.length < 3 && (
          <button
            onClick={onOpenExplorer}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-semibold rounded-xl border border-slate-700 transition-colors"
          >
            + Add Another College to Compare
          </button>
        )}
      </div>

      {/* Comparison Grid */}
      <div className="glass-panel rounded-3xl border border-slate-800 overflow-x-auto shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900 border-b border-slate-800">
              <th className="p-4 w-48 text-xs font-bold text-slate-400 uppercase">Metric / Property</th>
              {comparedColleges.map((college) => (
                <th key={college.id} className="p-4 min-w-[240px] text-center border-l border-slate-800/80">
                  <div className="relative pt-2">
                    <button
                      onClick={() => onRemoveCollege(college.id)}
                      className="absolute -top-1 right-0 p-1 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white transition-colors"
                      title="Remove"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center font-bold text-indigo-400 text-sm mx-auto shadow mb-2">
                      {college.code}
                    </div>
                    <h3 className="font-extrabold text-white text-sm line-clamp-1">{college.name}</h3>
                    <span className="text-[11px] text-slate-400 flex items-center justify-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-indigo-400" />
                      {college.location}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-xs">
            {/* KEA Code */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">KEA College Code</td>
              {comparedColleges.map((c) => (
                <td key={c.id} className="p-4 text-center font-bold text-indigo-300 border-l border-slate-800/80">
                  {c.code}
                </td>
              ))}
            </tr>

            {/* NIRF Ranking */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">NIRF Ranking</td>
              {comparedColleges.map((c) => (
                <td key={c.id} className="p-4 text-center border-l border-slate-800/80">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 font-bold text-xs">
                    #{c.nirf || 'N/A'}
                  </span>
                </td>
              ))}
            </tr>

            {/* NAAC Accreditation */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">NAAC Grade</td>
              {comparedColleges.map((c) => (
                <td key={c.id} className="p-4 text-center font-extrabold text-amber-300 border-l border-slate-800/80">
                  Grade {c.naac || 'N/A'}
                </td>
              ))}
            </tr>

            {/* Avg Package */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">Average Placement Package</td>
              {comparedColleges.map((c) => (
                <td key={c.id} className="p-4 text-center font-black text-emerald-400 text-sm border-l border-slate-800/80">
                  {c.avgPackage}
                </td>
              ))}
            </tr>

            {/* Highest Package */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">Highest Placement Package</td>
              {comparedColleges.map((c) => (
                <td key={c.id} className="p-4 text-center font-black text-indigo-300 text-sm border-l border-slate-800/80">
                  {c.highestPackage}
                </td>
              ))}
            </tr>

            {/* Govt Fee */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">KCET Govt Fee</td>
              {comparedColleges.map((c) => (
                <td key={c.id} className="p-4 text-center font-semibold text-amber-300 border-l border-slate-800/80">
                  {c.feeGovt}
                </td>
              ))}
            </tr>

            {/* Management Fee */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">Management Quota Fee</td>
              {comparedColleges.map((c) => (
                <td key={c.id} className="p-4 text-center font-semibold text-slate-300 border-l border-slate-800/80">
                  {c.feeManagement}
                </td>
              ))}
            </tr>

            {/* Campus Size */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">Campus Size</td>
              {comparedColleges.map((c) => (
                <td key={c.id} className="p-4 text-center text-slate-300 border-l border-slate-800/80">
                  {c.campusSize}
                </td>
              ))}
            </tr>

            {/* CS Cutoff (GM) */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">Computer Science (GM Cutoff)</td>
              {comparedColleges.map((c) => {
                const csObj = c.cutoffs.find(b => b.branch === 'CS');
                const rank = csObj?.round1?.GM;
                return (
                  <td key={c.id} className="p-4 text-center border-l border-slate-800/80 font-extrabold text-indigo-300">
                    {rank ? rank.toLocaleString() : 'N/A'}
                  </td>
                );
              })}
            </tr>

            {/* AI Cutoff (GM) */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">AI & ML (GM Cutoff)</td>
              {comparedColleges.map((c) => {
                const aiObj = c.cutoffs.find(b => b.branch === 'AI');
                const rank = aiObj?.round1?.GM;
                return (
                  <td key={c.id} className="p-4 text-center border-l border-slate-800/80 font-extrabold text-indigo-300">
                    {rank ? rank.toLocaleString() : 'N/A'}
                  </td>
                );
              })}
            </tr>

            {/* EC Cutoff (GM) */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">Electronics & Comm (GM Cutoff)</td>
              {comparedColleges.map((c) => {
                const ecObj = c.cutoffs.find(b => b.branch === 'EC');
                const rank = ecObj?.round1?.GM;
                return (
                  <td key={c.id} className="p-4 text-center border-l border-slate-800/80 font-extrabold text-indigo-300">
                    {rank ? rank.toLocaleString() : 'N/A'}
                  </td>
                );
              })}
            </tr>

            {/* Actions */}
            <tr>
              <td className="p-4 font-bold text-slate-400 bg-slate-900/40">View Profile</td>
              {comparedColleges.map((c) => (
                <td key={c.id} className="p-4 text-center border-l border-slate-800/80">
                  <button
                    onClick={() => onSelectCollege(c)}
                    className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors"
                  >
                    View Full Profile
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
