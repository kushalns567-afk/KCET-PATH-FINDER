import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, MapPin, Building2, TrendingUp, 
  Eye, Check, Plus, ExternalLink, RefreshCw, BarChart2
} from 'lucide-react';
import { CATEGORIES, BRANCHES, LOCATIONS } from '../data/kcetData';

export default function CutoffExplorer({ 
  colleges, 
  onSelectCollege, 
  onAddToOptionEntry,
  savedOptions 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('GM');
  const [selectedBranch, setSelectedBranch] = useState('ALL');
  const [selectedLocation, setSelectedLocation] = useState('All Regions');
  const [round, setRound] = useState('round1');
  const [maxCutoffFilter, setMaxCutoffFilter] = useState(150000);

  const cutoffRows = useMemo(() => {
    const rows = [];

    colleges.forEach(college => {
      // Search filter
      const matchSearch = 
        college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        college.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        college.location.toLowerCase().includes(searchTerm.toLowerCase());

      if (!matchSearch) return;

      // Location filter
      if (selectedLocation !== 'All Regions' && college.location !== selectedLocation) {
        return;
      }

      college.cutoffs.forEach(cutoffObj => {
        // Branch filter
        if (selectedBranch !== 'ALL' && cutoffObj.branch !== selectedBranch) {
          return;
        }

        const cutoffData = cutoffObj[round] || {};
        const cutoffValue = cutoffData[selectedCategory];

        if (!cutoffValue) return;
        if (cutoffValue > maxCutoffFilter) return;

        const branchInfo = BRANCHES.find(b => b.code === cutoffObj.branch) || {};

        rows.push({
          id: `${college.id}-${cutoffObj.branch}`,
          college,
          branchCode: cutoffObj.branch,
          branchName: branchInfo.name || cutoffObj.branch,
          branchIcon: branchInfo.icon || '🎓',
          cutoffRank: cutoffValue,
          category: selectedCategory,
          round,
          history: cutoffObj.history || {}
        });
      });
    });

    // Sort rows by cutoff rank ascending
    return rows.sort((a, b) => a.cutoffRank - b.cutoffRank);
  }, [colleges, searchTerm, selectedCategory, selectedBranch, selectedLocation, round, maxCutoffFilter]);

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              <Building2 className="w-6 h-6 text-indigo-400" />
              KCET Cutoff Explorer
            </h1>
            <p className="text-xs text-slate-400">
              Browse official KEA Cutoff ranks across all Karnataka colleges, courses, and categories.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search college name, code (e.g. RVCE, E003)..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-semibold text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-800/80">
          {/* Category */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-semibold text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Branch */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Engineering Branch
            </label>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-semibold text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="ALL">All Branches</option>
              {BRANCHES.map(b => (
                <option key={b.code} value={b.code}>{b.icon} {b.name} ({b.code})</option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Region
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-semibold text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              {LOCATIONS.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Round Switcher */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Counseling Round
            </label>
            <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-700">
              <button
                type="button"
                onClick={() => setRound('round1')}
                className={`flex-1 py-1 text-xs font-bold rounded-lg transition-all ${
                  round === 'round1' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Round 1
              </button>
              <button
                type="button"
                onClick={() => setRound('round2')}
                className={`flex-1 py-1 text-xs font-bold rounded-lg transition-all ${
                  round === 'round2' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Round 2
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Stats */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>Showing <strong className="text-white font-bold">{cutoffRows.length}</strong> Cutoff Records</span>
        <span>Quota: <strong className="text-indigo-300 font-semibold">{selectedCategory}</strong></span>
      </div>

      {/* Cutoff Grid Table */}
      {cutoffRows.length === 0 ? (
        <div className="glass-card p-12 rounded-3xl text-center space-y-3">
          <p className="text-sm font-semibold text-slate-300">No cutoffs matched your filters.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedBranch('ALL');
              setSelectedLocation('All Regions');
            }}
            className="px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl hover:bg-indigo-500 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/90 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                  <th className="py-3.5 px-4">College & Code</th>
                  <th className="py-3.5 px-4">Branch</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Cutoff Rank ({selectedCategory})</th>
                  <th className="py-3.5 px-4">Historical Trend</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {cutoffRows.map((row) => {
                  const isSaved = savedOptions.some(opt => opt.id === row.id);
                  const h2023 = row.history[2023] || 'N/A';
                  const h2024 = row.history[2024] || 'N/A';
                  const h2025 = row.history[2025] || row.cutoffRank;

                  return (
                    <tr 
                      key={row.id}
                      className="hover:bg-slate-800/40 transition-colors group"
                    >
                      {/* College Name & Code */}
                      <td className="py-3.5 px-4 font-medium">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-extrabold flex items-center justify-center shrink-0">
                            {row.college.code}
                          </span>
                          <div>
                            <button
                              onClick={() => onSelectCollege(row.college)}
                              className="font-bold text-white group-hover:text-indigo-300 transition-colors text-xs text-left line-clamp-1"
                            >
                              {row.college.name}
                            </button>
                            <span className="text-[10px] text-slate-400">{row.college.type}</span>
                          </div>
                        </div>
                      </td>

                      {/* Branch */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-base">{row.branchIcon}</span>
                          <div>
                            <span className="font-semibold text-slate-200">{row.branchCode}</span>
                            <span className="text-[10px] text-slate-400 block line-clamp-1">{row.branchName}</span>
                          </div>
                        </div>
                      </td>

                      {/* Location */}
                      <td className="py-3.5 px-4 text-slate-300">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 text-slate-300 text-[11px]">
                          <MapPin className="w-3 h-3 text-indigo-400" />
                          {row.college.location}
                        </span>
                      </td>

                      {/* Cutoff Rank */}
                      <td className="py-3.5 px-4">
                        <div className="space-y-1">
                          <span className="text-sm font-extrabold text-indigo-300">
                            {row.cutoffRank.toLocaleString()}
                          </span>
                          {/* Rank indicator bar */}
                          <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                              style={{ width: `${Math.max(5, Math.min(100, (1 - row.cutoffRank / 50000) * 100))}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>

                      {/* History */}
                      <td className="py-3.5 px-4 text-[11px] text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">'23: {h2023}</span>
                          <span>→</span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">'24: {h2024}</span>
                          <span>→</span>
                          <span className="px-1.5 py-0.5 rounded bg-indigo-950 border border-indigo-800 font-bold text-indigo-300">'25: {h2025}</span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => onSelectCollege(row.college)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => onAddToOptionEntry({
                              id: row.id,
                              college: row.college,
                              branchCode: row.branchCode,
                              branchName: row.branchName,
                              branchIcon: row.branchIcon,
                              cutoffRank: row.cutoffRank,
                              category: row.category,
                              chanceType: 'EXPLORED',
                              chanceScore: 100
                            })}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                              isSaved
                                ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                            }`}
                          >
                            {isSaved ? 'Added' : '+ Option'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
