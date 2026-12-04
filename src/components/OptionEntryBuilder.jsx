import React from 'react';
import { 
  FileText, ArrowUp, ArrowDown, Trash2, Download, 
  Printer, CheckCircle2, AlertCircle, Info, Sparkles,
  Cloud, CloudOff, LogIn
} from 'lucide-react';

export default function OptionEntryBuilder({ 
  savedOptions, 
  onMoveUp, 
  onMoveDown, 
  onRemoveOption,
  onClearAll,
  onSelectCollege,
  user,
  onSignIn,
  isSynced
}) {
  // Export as CSV
  const handleExportCSV = () => {
    if (savedOptions.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,Priority,College Code,College Name,Branch Code,Branch Name,Category,Cutoff Rank\n";
    
    savedOptions.forEach((opt, index) => {
      csvContent += `${index + 1},"${opt.college.code}","${opt.college.name}","${opt.branchCode}","${opt.branchName}","${opt.category}",${opt.cutoffRank}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `KCET_Option_Entry_List.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Print Option Entry List
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-indigo-400" />
            Mock KCET Option Entry Assistant
            {isSynced && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <Cloud className="w-3 h-3" /> Synced
              </span>
            )}
          </h1>
          <p className="text-xs text-slate-400">
            Build, reorder, and export your priority list for KEA Counseling Option Entry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {savedOptions.length > 0 && (
            <>
              <button
                onClick={onClearAll}
                className="px-3 py-2 bg-slate-900 border border-slate-800 text-rose-400 hover:bg-rose-950/40 rounded-xl text-xs font-semibold transition-colors"
              >
                Clear List
              </button>

              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>

              <button
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors shadow-lg shadow-indigo-600/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Sign-in nudge for guests */}
      {!user && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs">
          <CloudOff className="w-5 h-5 text-amber-400 shrink-0" />
          <div className="flex-1">
            <span className="font-bold text-amber-300">Not signed in — </span>
            <span className="text-slate-300">Your option list is only saved locally in this browser. Sign in to sync across devices.</span>
          </div>
          <button
            onClick={onSignIn}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-xs transition-colors shrink-0"
          >
            <LogIn className="w-3.5 h-3.5" /> Sign In
          </button>
        </div>
      )}

      {/* Main List Box */}
      {savedOptions.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
            <FileText className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-white">Your Option Entry List is Empty</h2>
          <p className="text-xs text-slate-400">
            Add colleges and engineering branches from the <strong>College Predictor</strong> or <strong>Cutoff Explorer</strong> to start building your priority list.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Validation Notice */}
          <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-3 text-xs text-indigo-300">
            <Sparkles className="w-5 h-5 text-indigo-400 shrink-0" />
            <div>
              <strong className="font-bold text-white">Counseling Tip:</strong> Place your top choice (dream colleges) at the top (Priority 1, 2, 3...) followed by moderate target options, and keep safer choices towards the bottom of your option entry list.
            </div>
          </div>

          <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                    <th className="py-3.5 px-4 w-16 text-center">Priority</th>
                    <th className="py-3.5 px-4">College Code & Name</th>
                    <th className="py-3.5 px-4">Branch</th>
                    <th className="py-3.5 px-4">Location</th>
                    <th className="py-3.5 px-4">Cutoff Rank ({savedOptions[0]?.category || 'GM'})</th>
                    <th className="py-3.5 px-4 text-center">Reorder Priority</th>
                    <th className="py-3.5 px-4 text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs">
                  {savedOptions.map((option, index) => (
                    <tr 
                      key={option.id}
                      className="hover:bg-slate-800/40 transition-colors"
                    >
                      {/* Priority Badge */}
                      <td className="py-3.5 px-4 text-center">
                        <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-black text-xs inline-flex items-center justify-center shadow">
                          {index + 1}
                        </span>
                      </td>

                      {/* College */}
                      <td className="py-3.5 px-4 font-semibold">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-slate-800 text-indigo-400 text-[10px] font-extrabold flex items-center justify-center">
                            {option.college.code}
                          </span>
                          <div>
                            <button
                              onClick={() => onSelectCollege(option.college)}
                              className="font-bold text-white hover:text-indigo-300 text-xs text-left line-clamp-1"
                            >
                              {option.college.name}
                            </button>
                            <span className="text-[10px] text-slate-400">{option.college.type}</span>
                          </div>
                        </div>
                      </td>

                      {/* Branch */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-base">{option.branchIcon}</span>
                          <div>
                            <span className="font-bold text-indigo-300">{option.branchCode}</span>
                            <span className="text-[10px] text-slate-400 block line-clamp-1">{option.branchName}</span>
                          </div>
                        </div>
                      </td>

                      {/* Location */}
                      <td className="py-3.5 px-4 text-slate-300">
                        {option.college.location}
                      </td>

                      {/* Cutoff */}
                      <td className="py-3.5 px-4 font-extrabold text-amber-300">
                        {option.cutoffRank.toLocaleString()}
                      </td>

                      {/* Reorder Controls */}
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => onMoveUp(index)}
                            disabled={index === 0}
                            className={`p-1.5 rounded-lg border transition-colors ${
                              index === 0
                                ? 'opacity-30 cursor-not-allowed bg-slate-900 border-slate-800 text-slate-500'
                                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                            }`}
                            title="Move Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onMoveDown(index)}
                            disabled={index === savedOptions.length - 1}
                            className={`p-1.5 rounded-lg border transition-colors ${
                              index === savedOptions.length - 1
                                ? 'opacity-30 cursor-not-allowed bg-slate-900 border-slate-800 text-slate-500'
                                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                            }`}
                            title="Move Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                      {/* Remove */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onRemoveOption(option.id)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white transition-colors"
                          title="Remove Option"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
