import React, { useState } from 'react';
import { X, Plus, Loader2, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, BRANCHES, LOCATIONS } from '../data/kcetData';
import { collegesApi } from '../api/client';

export default function AddCutoffModal({ onClose, onAddCollege, backendOnline }) {
  const [code, setCode] = useState('E199');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('Bengaluru');
  const [type, setType] = useState('Autonomous / Private');
  const [nirf, setNirf] = useState('');
  const [avgPackage, setAvgPackage] = useState('7.0 LPA');
  const [feeGovt, setFeeGovt] = useState('₹1,07,840 / yr');
  const [branch, setBranch] = useState('CS');
  const [cutoffGM, setCutoffGM] = useState('15000');
  const [cutoff2AG, setCutoff2AG] = useState('22000');
  const [cutoffSCG, setCutoffSCG] = useState('65000');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const buildCollegeObject = () => {
    const cutoffData = {
      branch,
      round1: {
        GM: Number(cutoffGM) || 20000,
        '2AG': Number(cutoff2AG) || 30000,
        '3AG': Math.round(Number(cutoffGM) * 1.2) || 24000,
        SCG: Number(cutoffSCG) || 70000,
        STG: Math.round(Number(cutoffSCG) * 1.1) || 80000,
        SNQ: Math.round(Number(cutoffGM) * 0.7) || 14000,
      },
      round2: {
        GM: Math.round(Number(cutoffGM) * 1.15) || 23000,
        '2AG': Math.round(Number(cutoff2AG) * 1.15) || 34500,
        SCG: Math.round(Number(cutoffSCG) * 1.15) || 80500,
      },
      history: {
        2023: Math.round(Number(cutoffGM) * 0.9),
        2024: Math.round(Number(cutoffGM) * 0.95),
        2025: Number(cutoffGM),
      },
    };

    return {
      id: `custom-${Date.now()}`,
      code: code.toUpperCase().trim(),
      name: name.trim(),
      location,
      type,
      nirf: Number(nirf) || null,
      naac: 'A',
      avgPackage,
      highestPackage: '25.0 LPA',
      feeGovt,
      feeManagement: '₹4,50,000 / yr',
      campusSize: '15 Acres',
      facilities: ['Wi-Fi', 'Library', 'Hostel', 'Labs'],
      website: 'https://kea.kar.nic.in',
      phone: '080-23460460',
      email: 'kea@kar.nic.in',
      cutoffs: [cutoffData],
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !code) return;
    setError('');
    setLoading(true);

    const payload = buildCollegeObject();

    try {
      if (backendOnline) {
        // Persist to backend; use the returned college object (has real DB id)
        const data = await collegesApi.create(payload);
        onAddCollege(data.college || payload);
      } else {
        // Offline — add only to local state
        onAddCollege(payload);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save. Check connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl glass-panel rounded-3xl border border-slate-700 p-6 sm:p-8 shadow-2xl space-y-6 my-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Plus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Add Custom KCET Cutoff</h2>
            <p className="text-xs text-slate-400">
              Insert custom college or updated KEA cutoff details
              {backendOnline && <span className="ml-1 text-emerald-400">· Will save to server</span>}
            </p>
          </div>
        </div>

        {error && (
          <div className="px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 uppercase">KEA College Code</label>
              <input
                type="text"
                required
                value={code}
                onChange={e => setCode(e.target.value)}
                className="w-full mt-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-300 uppercase">Location / Region</label>
              <select
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full mt-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {LOCATIONS.filter(l => l !== 'All Regions').map(l => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 uppercase">College Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Government Engineering College, Mysuru"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full mt-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 uppercase">Branch</label>
              <select
                value={branch}
                onChange={e => setBranch(e.target.value)}
                className="w-full mt-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {BRANCHES.map(b => (
                  <option key={b.code} value={b.code}>{b.icon} {b.name} ({b.code})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-300 uppercase">Average Package</label>
              <input
                type="text"
                value={avgPackage}
                onChange={e => setAvgPackage(e.target.value)}
                className="w-full mt-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <span className="font-bold text-indigo-300 block">Cutoff Ranks (Round 1)</span>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'GM Cutoff', value: cutoffGM, setter: setCutoffGM },
                { label: '2AG Cutoff', value: cutoff2AG, setter: setCutoff2AG },
                { label: 'SCG Cutoff', value: cutoffSCG, setter: setCutoffSCG },
              ].map(({ label, value, setter }) => (
                <div key={label}>
                  <label className="text-[10px] text-slate-400 font-semibold uppercase">{label}</label>
                  <input
                    type="number"
                    value={value}
                    onChange={e => setter(e.target.value)}
                    className="w-full mt-1 px-2.5 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-white font-extrabold text-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-semibold hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-indigo-600/20 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              {loading ? 'Saving...' : 'Add Cutoff Record'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
