import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Sparkles, Compass, SlidersHorizontal, FileText, 
  Plus, GraduationCap, Building2, MapPin, ExternalLink, 
  LogIn, LogOut, User, Loader2, WifiOff
} from 'lucide-react';
import { COLLEGES as staticColleges } from './data/kcetData';
import CollegePredictor from './components/CollegePredictor';
import CutoffExplorer from './components/CutoffExplorer';
import CollegeDetailModal from './components/CollegeDetailModal';
import CollegeCompare from './components/CollegeCompare';
import OptionEntryBuilder from './components/OptionEntryBuilder';
import AddCutoffModal from './components/AddCutoffModal';
import FeedbackSection from './components/FeedbackSection';
import AuthModal from './components/AuthModal';
import SignInLanding from './components/SignInLanding';
import { collegesApi, optionsApi, authApi, clearToken, getToken } from './api/client';

export default function App() {
  const [colleges, setColleges] = useState(staticColleges);
  const [activeTab, setActiveTab] = useState('PREDICTOR');
  const [selectedCollegeModal, setSelectedCollegeModal] = useState(null);
  const [showAddCutoffModal, setShowAddCutoffModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [comparedColleges, setComparedColleges] = useState([]);
  const [savedOptions, setSavedOptions] = useState([]);
  const [user, setUser] = useState(null);
  const [isGuestMode, setIsGuestMode] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(!!getToken());
  const [backendOnline, setBackendOnline] = useState(null); // null=checking, true, false
  const [loadingColleges, setLoadingColleges] = useState(false);
  const syncTimer = useRef(null);

  // ── 1. Boot: check backend & restore session ──────────────────────────────
  useEffect(() => {
    async function boot() {
      try {
        await fetch('http://localhost:5000/api/health');
        setBackendOnline(true);
        loadCollegesFromAPI();
        const token = getToken();
        if (token) {
          await restoreSession();
        } else {
          setCheckingAuth(false);
        }
      } catch {
        setBackendOnline(false);
        setCheckingAuth(false);
        // Fall back to static data (already set as initial state)
      }
    }
    boot();
  }, []);

  // ── 2. Load colleges from backend ────────────────────────────────────────
  const loadCollegesFromAPI = async () => {
    setLoadingColleges(true);
    try {
      const data = await collegesApi.list({ limit: 300 });
      if (data.colleges && data.colleges.length > 0) {
        setColleges(data.colleges);
      }
    } catch {
      // keep static colleges
    } finally {
      setLoadingColleges(false);
    }
  };

  // ── 3. Restore auth session ───────────────────────────────────────────────
  const restoreSession = async () => {
    try {
      const data = await authApi.me();
      setUser(data.user);
      loadOptionsFromAPI();
    } catch {
      clearToken();
    } finally {
      setCheckingAuth(false);
    }
  };

  // ── 4. Load saved options from backend ───────────────────────────────────
  const loadOptionsFromAPI = async () => {
    try {
      const data = await optionsApi.list();
      if (data.options && data.options.length > 0) {
        setSavedOptions(data.options);
      }
    } catch {
      // keep local state
    }
  };

  // ── 5. Sync options to backend (debounced) ───────────────────────────────
  const syncOptionsToBackend = useCallback((options) => {
    if (!user || !backendOnline) return;
    clearTimeout(syncTimer.current);
    syncTimer.current = setTimeout(async () => {
      try {
        await optionsApi.sync(options);
      } catch {
        // silent fail - local state is source of truth
      }
    }, 1200);
  }, [user, backendOnline]);

  // ── 6. Auth handlers ──────────────────────────────────────────────────────
  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setIsGuestMode(false);
    setShowAuthModal(false);
    loadOptionsFromAPI();
  };

  const handleLogout = () => {
    clearToken();
    setUser(null);
    setSavedOptions([]);
    setIsGuestMode(false); // Return to Sign In landing page
  };

  // ── 7. Compare handlers ───────────────────────────────────────────────────
  const handleToggleCompare = (college) => {
    if (comparedColleges.some(c => c.id === college.id)) {
      setComparedColleges(prev => prev.filter(c => c.id !== college.id));
    } else {
      if (comparedColleges.length >= 3) {
        alert('You can compare up to 3 colleges side-by-side.');
        return;
      }
      setComparedColleges(prev => [...prev, college]);
    }
  };

  const handleRemoveCompare = (id) => {
    setComparedColleges(prev => prev.filter(c => c.id !== id));
  };

  // ── 8. Option Entry handlers ──────────────────────────────────────────────
  const handleAddToOptionEntry = (predictionItem) => {
    setSavedOptions(prev => {
      const exists = prev.some(opt => opt.id === predictionItem.id);
      const updated = exists
        ? prev.filter(opt => opt.id !== predictionItem.id)
        : [...prev, predictionItem];
      syncOptionsToBackend(updated);
      return updated;
    });
  };

  const handleMoveUpOption = (index) => {
    if (index === 0) return;
    setSavedOptions(prev => {
      const updated = [...prev];
      [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
      syncOptionsToBackend(updated);
      return updated;
    });
  };

  const handleMoveDownOption = (index) => {
    setSavedOptions(prev => {
      if (index === prev.length - 1) return prev;
      const updated = [...prev];
      [updated[index + 1], updated[index]] = [updated[index], updated[index + 1]];
      syncOptionsToBackend(updated);
      return updated;
    });
  };

  const handleRemoveOption = (id) => {
    setSavedOptions(prev => {
      const updated = prev.filter(opt => opt.id !== id);
      syncOptionsToBackend(updated);
      return updated;
    });
  };

  const handleClearAllOptions = () => {
    if (window.confirm('Are you sure you want to clear your Option Entry list?')) {
      setSavedOptions([]);
      if (user && backendOnline) {
        optionsApi.clear().catch(() => {});
      }
    }
  };

  // ── 9. Add College (local + backend) ─────────────────────────────────────
  const handleAddCollege = (newCollege) => {
    setColleges(prev => [newCollege, ...prev]);
  };

  // ── Render Loading Splash ─────────────────────────────────────────────────
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-300 space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center animate-pulse">
          <GraduationCap className="w-6 h-6 text-indigo-400" />
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
          <span>Loading KCET Pathfinder...</span>
        </div>
      </div>
    );
  }

  // ── First Page: Dedicated Sign In / Register Landing ─────────────────────
  if (!user && !isGuestMode) {
    return (
      <SignInLanding
        onAuthSuccess={handleAuthSuccess}
        onContinueAsGuest={() => setIsGuestMode(true)}
        backendOnline={backendOnline}
      />
    );
  }

  // ── Render Main Dashboard ────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 py-3">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('PREDICTOR')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-600/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-white">KCET <span className="gradient-text">Pathfinder</span></span>
                {/* Backend status dot */}
                {backendOnline === true && (
                  <span title="Backend connected" className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-1" />
                )}
                {backendOnline === false && (
                  <span title="Offline mode" className="w-2 h-2 rounded-full bg-amber-400 ml-1" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-1">Karnataka Engineering Cutoff &amp; Counseling Guide</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 shadow-inner">
            {[
              { id: 'PREDICTOR', icon: Sparkles, label: 'College Predictor' },
              { id: 'EXPLORER',  icon: Compass,  label: 'Cutoff Explorer' },
              { id: 'COMPARE',   icon: SlidersHorizontal, label: 'Compare', badge: comparedColleges.length },
              { id: 'OPTIONS',   icon: FileText, label: 'Option Entry', badge: savedOptions.length, badgeColor: 'emerald' },
            ].map(({ id, icon: Icon, label, badge, badgeColor = 'indigo' }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all relative ${
                  activeTab === id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
                {badge > 0 && (
                  <span className={`w-4 h-4 rounded-full bg-${badgeColor}-400 text-slate-950 font-black text-[10px] flex items-center justify-center ml-0.5`}>
                    {badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {loadingColleges && (
              <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
            )}

            {backendOnline === false && (
              <span className="hidden sm:flex items-center gap-1 text-[10px] text-amber-400 font-semibold px-2 py-1 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                <WifiOff className="w-3 h-3" /> Offline Mode
              </span>
            )}

            <button
              onClick={() => setShowAddCutoffModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 transition-colors"
            >
              <Plus className="w-4 h-4 text-indigo-400" />
              <span className="hidden sm:inline">Add Cutoff</span>
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-[10px]">
                    {user.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="leading-none">
                    <div className="font-semibold text-white">{user.name}</div>
                    {user.kcet_rank && <div className="text-[10px] text-indigo-300">Rank #{user.kcet_rank}</div>}
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsGuestMode(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors shadow-lg shadow-indigo-600/20"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In / Register</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden sticky top-[64px] z-30 bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-around text-xs font-bold">
        {[
          { id: 'PREDICTOR', label: 'Predictor' },
          { id: 'EXPLORER', label: 'Explorer' },
          { id: 'COMPARE', label: `Compare (${comparedColleges.length})` },
          { id: 'OPTIONS', label: `Options (${savedOptions.length})` },
        ].map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`px-3 py-1.5 rounded-lg ${activeTab === id ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'PREDICTOR' && (
          <CollegePredictor
            colleges={colleges}
            onSelectCollege={c => setSelectedCollegeModal(c)}
            onToggleCompare={handleToggleCompare}
            comparedColleges={comparedColleges}
            onAddToOptionEntry={handleAddToOptionEntry}
            savedOptions={savedOptions}
          />
        )}
        {activeTab === 'EXPLORER' && (
          <CutoffExplorer
            colleges={colleges}
            onSelectCollege={c => setSelectedCollegeModal(c)}
            onAddToOptionEntry={handleAddToOptionEntry}
            savedOptions={savedOptions}
          />
        )}
        {activeTab === 'COMPARE' && (
          <CollegeCompare
            comparedColleges={comparedColleges}
            onRemoveCollege={handleRemoveCompare}
            onSelectCollege={c => setSelectedCollegeModal(c)}
            onOpenExplorer={() => setActiveTab('EXPLORER')}
          />
        )}
        {activeTab === 'OPTIONS' && (
          <OptionEntryBuilder
            savedOptions={savedOptions}
            onMoveUp={handleMoveUpOption}
            onMoveDown={handleMoveDownOption}
            onRemoveOption={handleRemoveOption}
            onClearAll={handleClearAllOptions}
            onSelectCollege={c => setSelectedCollegeModal(c)}
            user={user}
            onSignIn={() => setShowAuthModal(true)}
            isSynced={!!user && backendOnline}
          />
        )}
      </main>

      {/* Modals */}
      {selectedCollegeModal && (
        <CollegeDetailModal
          college={selectedCollegeModal}
          onClose={() => setSelectedCollegeModal(null)}
          onAddToOptionEntry={handleAddToOptionEntry}
          savedOptions={savedOptions}
        />
      )}
      {showAddCutoffModal && (
        <AddCutoffModal
          onClose={() => setShowAddCutoffModal(false)}
          onAddCollege={handleAddCollege}
          backendOnline={backendOnline}
        />
      )}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {/* Feedback */}
      <FeedbackSection user={user} />

      {/* Footer */}
      <footer className="mt-auto bg-slate-950 border-t border-slate-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span className="font-bold text-white">KCET Pathfinder</span>
              <span>— Karnataka CET Counseling &amp; Cutoff Portal</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://cetonline.karnataka.gov.in/kea/" target="_blank" rel="noopener noreferrer"
                className="hover:text-indigo-300 flex items-center gap-1 transition-colors">
                <span>Official KEA Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://kea.kar.nic.in" target="_blank" rel="noopener noreferrer"
                className="hover:text-indigo-300 flex items-center gap-1 transition-colors">
                <span>KEA Seat Matrix</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 text-center leading-relaxed">
            Disclaimer: Cutoff ranks and college predictor calculations are provided for reference and guidance based on historic KEA counseling rounds.
            Official allotment depends on real-time KEA seat matrix and option entry submissions.
          </p>
        </div>
      </footer>
    </div>
  );
}
