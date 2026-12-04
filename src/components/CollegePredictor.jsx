import React, { useState, useMemo } from 'react';
import { 
  Sparkles, CheckCircle2, AlertTriangle, Flame, SlidersHorizontal, 
  MapPin, ShieldCheck, Award, IndianRupee, ArrowUpRight, 
  Plus, Check, Info, Filter, Zap, RefreshCw
} from 'lucide-react';
import { CATEGORIES, BRANCHES, LOCATIONS } from '../data/kcetData';

export default function CollegePredictor({ 
  colleges, 
  onSelectCollege, 
  onToggleCompare, 
  comparedColleges,
  onAddToOptionEntry,
  savedOptions 
}) {
  const [studentRank, setStudentRank] = useState(8500);
  const [selectedCategory, setSelectedCategory] = useState('GM');
  const [selectedBranches, setSelectedBranches] = useState(['CS', 'AI', 'IS', 'EC']);
  const [selectedLocation, setSelectedLocation] = useState('All Regions');
  const [round, setRound] = useState('round1');
  const [activeTab, setActiveTab] = useState('ALL'); // ALL, SAFE, TARGET, DREAM
  const [sortBy, setSortBy] = useState('match'); // match, cutoff, nirf, placement

  // Calculate prediction for colleges
  const predictions = useMemo(() => {
    const rankNum = Number(studentRank) || 0;
    if (rankNum <= 0) return [];

    const results = [];

    colleges.forEach(college => {
      // Filter location if specified
      if (selectedLocation !== 'All Regions' && college.location !== selectedLocation) {
        return;
      }

      college.cutoffs.forEach(cutoffObj => {
        // Filter branch if specified
        if (selectedBranches.length > 0 && !selectedBranches.includes(cutoffObj.branch)) {
          return;
        }

        const cutoffData = cutoffObj[round] || {};
        const categoryCutoff = cutoffData[selectedCategory];

        if (!categoryCutoff) return; // Cutoff not available for this category

        const ratio = categoryCutoff / rankNum;
        let chanceType = ''; // SAFE, TARGET, DREAM
        let chanceScore = 0; // 0 to 100%

        if (ratio >= 1.25) {
          chanceType = 'SAFE';
          chanceScore = Math.min(99, Math.round(75 + (ratio - 1.25) * 20));
        } else if (ratio >= 0.85) {
          chanceType = 'TARGET';
          chanceScore = Math.round(50 + (ratio - 0.85) * 60);
        } else {
          chanceType = 'DREAM';
          chanceScore = Math.max(5, Math.round(ratio * 55));
        }

        const branchInfo = BRANCHES.find(b => b.code === cutoffObj.branch) || {};

        results.push({
          id: `${college.id}-${cutoffObj.branch}`,
          college,
          branchCode: cutoffObj.branch,
          branchName: branchInfo.name || cutoffObj.branch,
          branchIcon: branchInfo.icon || '🎓',
          cutoffRank: categoryCutoff,
          category: selectedCategory,
          chanceType,
          chanceScore,
          ratio
        });
      });
    });

    // Sorting
    results.sort((a, b) => {
      if (sortBy === 'match') return b.chanceScore - a.chanceScore;
      if (sortBy === 'cutoff') return a.cutoffRank - b.cutoffRank;
      if (sortBy === 'nirf') return (a.college.nirf || 999) - (b.college.nirf || 999);
      if (sortBy === 'placement') {
        const pA = parseFloat(a.college.avgPackage) || 0;
        const pB = parseFloat(b.college.avgPackage) || 0;
        return pB - pA;
      }
      return 0;
    });

    return results;
  }, [colleges, studentRank, selectedCategory, selectedBranches, selectedLocation, round, sortBy]);

  const filteredPredictions = useMemo(() => {
    if (activeTab === 'ALL') return predictions;
    return predictions.filter(p => p.chanceType === activeTab);
  }, [predictions, activeTab]);

  const safeCount = predictions.filter(p => p.chanceType === 'SAFE').length;
  const targetCount = predictions.filter(p => p.chanceType === 'TARGET').length;
  const dreamCount = predictions.filter(p => p.chanceType === 'DREAM').length;

  const toggleBranch = (code) => {
    if (selectedBranches.includes(code)) {
      if (selectedBranches.length > 1) {
        setSelectedBranches(selectedBranches.filter(b => b !== code));
      }
    } else {
      setSelectedBranches([...selectedBranches, code]);
    }
  };

  const selectAllBranches = () => {
    setSelectedBranches(BRANCHES.map(b => b.code));
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner / Input Section */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-6 md:p-8 border border-indigo-500/20 shadow-2xl">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            AI KCET College Suggester & Predictor
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Find Your Best Engineering College with Your <span className="gradient-text">KCET Rank</span>
          </h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base">
            Input your rank and quota to explore personalized college recommendations categorized into Safe, Target, and Dream options.
          </p>

          {/* Form Inputs Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Rank Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                <span>KCET Rank</span>
                <span className="text-indigo-400 text-xs">Required</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  max="250000"
                  value={studentRank}
                  onChange={(e) => setStudentRank(e.target.value)}
                  placeholder="e.g. 8500"
                  className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white font-bold placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-semibold bg-slate-800 px-2 py-0.5 rounded">
                  RANK
                </span>
              </div>
            </div>

            {/* Category Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Category / Quota
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-slate-900 text-white">
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Region Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Location Preference
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} className="bg-slate-900 text-white">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Round Switcher */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Counseling Round
              </label>
              <div className="flex rounded-xl bg-slate-900/90 p-1 border border-slate-700/80">
                <button
                  type="button"
                  onClick={() => setRound('round1')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    round === 'round1' 
                      ? 'bg-indigo-600 text-white shadow' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Round 1
                </button>
                <button
                  type="button"
                  onClick={() => setRound('round2')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    round === 'round2' 
                      ? 'bg-indigo-600 text-white shadow' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Round 2
                </button>
              </div>
            </div>
          </div>

          {/* Branch Filter Selector */}
          <div className="mt-5 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-indigo-400" />
                Target Engineering Branches ({selectedBranches.length} selected)
              </label>
              <button 
                type="button" 
                onClick={selectAllBranches}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                Select All
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {BRANCHES.map(branch => {
                const isSelected = selectedBranches.includes(branch.code);
                return (
                  <button
                    key={branch.code}
                    type="button"
                    onClick={() => toggleBranch(branch.code)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                      isSelected 
                        ? 'bg-indigo-500/20 border-indigo-500/80 text-indigo-200 shadow-sm' 
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <span>{branch.icon}</span>
                    <span>{branch.code}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stat Cards & Category Filter Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Suggestions */}
        <button
          onClick={() => setActiveTab('ALL')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTab === 'ALL'
              ? 'bg-indigo-600/20 border-indigo-500 text-white ring-2 ring-indigo-500/30'
              : 'glass-card text-slate-300 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase">Total Matched</span>
            <Zap className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="mt-2 text-2xl font-black text-white">{predictions.length}</div>
          <span className="text-xs text-indigo-300 font-medium">Colleges & Branches</span>
        </button>

        {/* Safe Options */}
        <button
          onClick={() => setActiveTab('SAFE')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTab === 'SAFE'
              ? 'bg-emerald-600/20 border-emerald-500 text-white ring-2 ring-emerald-500/30'
              : 'glass-card text-slate-300 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-400 uppercase flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Safe Options
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <div className="mt-2 text-2xl font-black text-emerald-400">{safeCount}</div>
          <span className="text-xs text-emerald-300/80 font-medium">&gt;90% Admission Chance</span>
        </button>

        {/* Target Options */}
        <button
          onClick={() => setActiveTab('TARGET')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTab === 'TARGET'
              ? 'bg-amber-600/20 border-amber-500 text-white ring-2 ring-amber-500/30'
              : 'glass-card text-slate-300 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-400 uppercase flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> Target Options
            </span>
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
          </div>
          <div className="mt-2 text-2xl font-black text-amber-400">{targetCount}</div>
          <span className="text-xs text-amber-300/80 font-medium">50% - 90% Moderate Chance</span>
        </button>

        {/* Dream Options */}
        <button
          onClick={() => setActiveTab('DREAM')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTab === 'DREAM'
              ? 'bg-rose-600/20 border-rose-500 text-white ring-2 ring-rose-500/30'
              : 'glass-card text-slate-300 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-400 uppercase flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> Reach / Dream
            </span>
            <span className="w-2 h-2 rounded-full bg-rose-400"></span>
          </div>
          <div className="mt-2 text-2xl font-black text-rose-400">{dreamCount}</div>
          <span className="text-xs text-rose-300/80 font-medium">&lt;50% Competitive Chance</span>
        </button>
      </div>

      {/* Results Header & Sort Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Recommended Colleges & Branches
            <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
              {filteredPredictions.length} Results
            </span>
          </h2>
          <p className="text-xs text-slate-400">
            Based on KCET Rank <span className="text-indigo-300 font-semibold">{studentRank}</span> ({selectedCategory} Category)
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-semibold text-slate-400 uppercase">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-medium text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="match">Admission Match %</option>
            <option value="cutoff">Cutoff Rank (Low to High)</option>
            <option value="nirf">NIRF Ranking</option>
            <option value="placement">Average Placement Package</option>
          </select>
        </div>
      </div>

      {/* College Prediction Cards Grid */}
      {filteredPredictions.length === 0 ? (
        <div className="glass-card p-12 rounded-3xl text-center space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
            <Info className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">No Colleges Found matching your criteria</h3>
          <p className="text-xs text-slate-400">
            Try adjusting your target branches, changing location filters, or entering a broader KCET rank range.
          </p>
          <button
            onClick={() => {
              setSelectedBranches(BRANCHES.map(b => b.code));
              setSelectedLocation('All Regions');
              setActiveTab('ALL');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-500 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPredictions.map((pred) => {
            const isCompared = comparedColleges.some(c => c.id === pred.college.id);
            const isSaved = savedOptions.some(opt => opt.id === pred.id);

            return (
              <div
                key={pred.id}
                className={`group relative rounded-2xl glass-card p-5 transition-all duration-300 flex flex-col justify-between ${
                  pred.chanceType === 'SAFE' 
                    ? 'border-emerald-500/30 hover:border-emerald-500/70' 
                    : pred.chanceType === 'TARGET'
                    ? 'border-amber-500/30 hover:border-amber-500/70'
                    : 'border-rose-500/30 hover:border-rose-500/70'
                }`}
              >
                <div>
                  {/* Card Header & Probability Badge */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-indigo-400 text-xs shrink-0 shadow">
                        {pred.college.code}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400">
                          <MapPin className="w-3 h-3 text-indigo-400" />
                          <span>{pred.college.location}</span>
                          {pred.college.nirf && (
                            <span className="px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-300 text-[10px] font-semibold">
                              NIRF #{pred.college.nirf}
                            </span>
                          )}
                        </div>
                        <h3 
                          onClick={() => onSelectCollege(pred.college)}
                          className="font-bold text-white text-sm line-clamp-1 group-hover:text-indigo-300 transition-colors cursor-pointer"
                        >
                          {pred.college.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Chance / Match Pill */}
                  <div className="my-3 flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{pred.branchIcon}</span>
                      <div>
                        <div className="text-xs font-bold text-white">{pred.branchName}</div>
                        <div className="text-[11px] text-slate-400">Code: <span className="font-semibold text-slate-200">{pred.branchCode}</span></div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                        pred.chanceType === 'SAFE'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : pred.chanceType === 'TARGET'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      }`}>
                        {pred.chanceType === 'SAFE' && <CheckCircle2 className="w-3 h-3" />}
                        {pred.chanceType === 'TARGET' && <AlertTriangle className="w-3 h-3" />}
                        {pred.chanceType === 'DREAM' && <Flame className="w-3 h-3" />}
                        {pred.chanceScore}% Match
                      </span>
                    </div>
                  </div>

                  {/* Key Stats Row */}
                  <div className="grid grid-cols-2 gap-2 my-3 text-xs">
                    <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                      <span className="text-[10px] text-slate-400 font-semibold uppercase block">Round Cutoff Rank</span>
                      <span className="text-sm font-extrabold text-indigo-300">{pred.cutoffRank.toLocaleString()}</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                      <span className="text-[10px] text-slate-400 font-semibold uppercase block">Avg Placement</span>
                      <span className="text-sm font-extrabold text-emerald-400">{pred.college.avgPackage}</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-3 mt-1 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectCollege(pred.college)}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onToggleCompare(pred.college)}
                    className={`p-2 rounded-xl border text-xs font-semibold transition-all ${
                      isCompared
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                    title="Compare College"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onAddToOptionEntry(pred)}
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isSaved
                        ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/50'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Option Entry</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
