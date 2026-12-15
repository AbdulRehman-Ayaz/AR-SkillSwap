import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Gamepad2,
  LogIn,
  Megaphone,
  Palette,
  PenTool,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  UserPlus,
  Video,
} from 'lucide-react';
import Navbar from './components/Navbar';
import AvatarDisplay from './components/AvatarDisplay';
import { DoodleArrow, DoodleSpark, DoodleSquiggle, DoodleUnderline } from './components/Doodles';
import StudentCard from './components/StudentCard';
import SwapModal from './components/SwapModal';
import ProfileModal from './components/ProfileModal';
import SignUpModal from './components/SignUpModal';
import LoginModal from './components/LoginModal';
import SkillQuizModal from './components/SkillQuizModal';
import SkillGameModal from './components/SkillGameModal';
import LearningVaultView from './components/LearningVaultView';
import DashboardView from './components/DashboardView';
import MyProfileView from './components/MyProfileView';
import {
  INITIAL_EXCHANGES,
  INITIAL_STUDENTS,
  SKILL_CATEGORIES,
} from './data/seedData';
import { computeSkillMatch } from './utils/matching';

const STORAGE_KEY = 'ar_skillswap_state_v5';
const CHANNEL_NAME = 'ar_skillswap_live_sync';

const RETRO_CATEGORIES = [
  { name: 'Programming & Tech', short: 'CODE', bg: 'bg-[#3E4EB8]', icon: Code2 },
  { name: 'Design & Creative', short: 'DESIGN', bg: 'bg-[#DC2626]', icon: Palette },
  { name: 'Video & Media', short: 'MEDIA', bg: 'bg-[#A21CAF]', icon: Video },
  { name: 'Marketing & Business', short: 'GROWTH', bg: 'bg-[#0D9488]', icon: Megaphone },
  { name: 'Academics & Writing', short: 'WRITING', bg: 'bg-[#F59E0B]', icon: PenTool },
];

function loadSavedState() {
  try {
    if (window.location.hash.startsWith('#sync=')) {
      const encoded = window.location.hash.slice(6);
      const decoded = JSON.parse(decodeURIComponent(escape(atob(encoded))));
      if (Array.isArray(decoded.students) && Array.isArray(decoded.exchanges)) {
        window.history.replaceState(null, '', window.location.pathname);
        return decoded;
      }
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.students) && Array.isArray(parsed.exchanges)) {
      return parsed;
    }
  } catch {
    // Ignore corrupt storage or malformed sync hash
  }
  return null;
}

export default function App() {
  const saved = useMemo(() => loadSavedState(), []);
  const [students, setStudents] = useState(saved?.students || INITIAL_STUDENTS);
  const [exchanges, setExchanges] = useState(saved?.exchanges || INITIAL_EXCHANGES);
  // Start in Guest mode (null) on first visit so user signs up or logs in cleanly
  const [activeStudentId, setActiveStudentId] = useState(
    saved?.activeStudentId ?? null
  );

  const [activeTab, setActiveTab] = useState('marketplace');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [mutualOnly, setMutualOnly] = useState(false);
  const [sortBy, setSortBy] = useState('match');
  const [recommendedSkillFilter, setRecommendedSkillFilter] = useState(null);

  const [swapTarget, setSwapTarget] = useState(null);
  const [profileTarget, setProfileTarget] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);
  const [loginModalState, setLoginModalState] = useState({ open: false, target: null });
  const [quizSkill, setQuizSkill] = useState(null);
  const [gameOpen, setGameOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__arToastTimer);
    window.__arToastTimer = window.setTimeout(() => setToast(null), 3200);
  };

  const tabIdRef = useRef(Math.random().toString(36).slice(2));
  const lastMutationTsRef = useRef(0);
  const isRemoteSyncRef = useRef(false);

  useEffect(() => {
    const isRemote = isRemoteSyncRef.current;
    if (isRemote) {
      isRemoteSyncRef.current = false;
    } else {
      lastMutationTsRef.current = Date.now();
    }

    const compactStudents = students.map((s) => ({
      ...s,
      avatarUrl: s.avatarUrl && s.avatarUrl.length > 100000 ? '' : s.avatarUrl,
      materials: (s.materials || []).map((m) =>
        m.fileData?.dataUrl && m.fileData.dataUrl.length > 350000
          ? { ...m, fileData: { name: m.fileData.name, dataUrl: '' } }
          : m
      ),
    }));

    const syncPayload = {
      senderTabId: tabIdRef.current,
      updatedAt: lastMutationTsRef.current,
      students: compactStudents,
      exchanges,
      activeStudentId,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ students, exchanges, activeStudentId, updatedAt: lastMutationTsRef.current }));
    } catch {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(syncPayload));
      } catch {
        // Ignore if storage is completely full
      }
    }

    if (isRemote) return;

    if ('BroadcastChannel' in window) {
      try {
        const ch = new BroadcastChannel(CHANNEL_NAME);
        ch.postMessage(syncPayload);
        ch.close();
      } catch {
        // Ignore clone errors
      }
    }
  }, [students, exchanges, activeStudentId]);

  useEffect(() => {
    const applyRemote = (data) => {
      if (!data || data.senderTabId === tabIdRef.current) return;
      if (!data.updatedAt || data.updatedAt <= lastMutationTsRef.current) return;
      if (Array.isArray(data.students) && Array.isArray(data.exchanges)) {
        lastMutationTsRef.current = data.updatedAt;
        isRemoteSyncRef.current = true;
        setStudents(data.students);
        setExchanges(data.exchanges);
      }
    };

    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          applyRemote(JSON.parse(e.newValue));
        } catch {
          // Ignore malformed storage event
        }
      }
    };
    window.addEventListener('storage', handleStorage);

    let ch = null;
    if ('BroadcastChannel' in window) {
      ch = new BroadcastChannel(CHANNEL_NAME);
      ch.onmessage = (event) => applyRemote(event.data);
    }
    return () => {
      window.removeEventListener('storage', handleStorage);
      if (ch) ch.close();
    };
  }, []);

  const activeStudent = activeStudentId
    ? students.find((s) => s.id === activeStudentId) || null
    : null;

  const peersWithMatch = useMemo(() => {
    if (!activeStudent) {
      return students.map((student) => ({ student, match: null }));
    }
    return students
      .filter((s) => s.id !== activeStudent.id)
      .map((student) => ({
        student,
        match: computeSkillMatch(activeStudent, student),
      }));
  }, [students, activeStudent]);

  const mutualMatches = useMemo(
    () =>
      peersWithMatch
        .filter((item) => item.match?.type === 'mutual')
        .sort((a, b) => b.match.score - a.match.score),
    [peersWithMatch]
  );

  const oneWayMatches = useMemo(
    () =>
      peersWithMatch
        .filter(
          (item) =>
            item.match?.type === 'can-learn' || item.match?.type === 'can-teach'
        )
        .sort((a, b) => b.match.score - a.match.score),
    [peersWithMatch]
  );

  const quizRecommendedPeers = useMemo(() => {
    if (!recommendedSkillFilter) return [];
    const targetSkill = recommendedSkillFilter.skill.toLowerCase();
    const keywords = targetSkill.split(/[\s/&]+/).filter((w) => w.length > 2);

    return peersWithMatch
      .filter(({ student }) =>
        student.offeredSkills.some((s) => {
          const name = s.name.toLowerCase();
          return (
            name.includes(targetSkill) ||
            targetSkill.includes(name) ||
            keywords.some((kw) => name.includes(kw))
          );
        })
      )
      .sort((a, b) => {
        const levelRank = (stu) => {
          const matched = stu.offeredSkills.find(
            (s) =>
              s.name.toLowerCase().includes(targetSkill) ||
              keywords.some((kw) => s.name.toLowerCase().includes(kw))
          );
          if (!matched) return 0;
          if (matched.level === 'Advanced') return 3;
          if (matched.level === 'Intermediate') return 2;
          return 1;
        };
        return (
          levelRank(b.student) - levelRank(a.student) ||
          (b.match?.score || 0) - (a.match?.score || 0)
        );
      });
  }, [peersWithMatch, recommendedSkillFilter]);

  const filteredMarketplace = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return peersWithMatch
      .filter(({ student, match }) => {
        if (mutualOnly && activeStudent && match?.type !== 'mutual') return false;

        if (selectedCategory !== 'All') {
          const hasCat =
            student.offeredSkills.some((s) => s.category === selectedCategory) ||
            student.desiredSkills.some((s) => s.category === selectedCategory);
          if (!hasCat) return false;
        }

        if (!q) return true;
        return (
          student.name.toLowerCase().includes(q) ||
          student.department.toLowerCase().includes(q) ||
          student.offeredSkills.some((s) => s.name.toLowerCase().includes(q)) ||
          student.desiredSkills.some((s) => s.name.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === 'match' && activeStudent) {
          return (b.match?.score || 0) - (a.match?.score || 0);
        }
        if (sortBy === 'swaps') {
          return b.student.completedSwaps - a.student.completedSwaps;
        }
        return a.student.name.localeCompare(b.student.name);
      });
  }, [peersWithMatch, searchQuery, selectedCategory, mutualOnly, sortBy, activeStudent]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) || selectedCategory !== 'All' || mutualOnly;

  const resetMarketplaceFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMutualOnly(false);
  };

  const requireAuth = (actionLabel = 'continue') => {
    if (activeStudent) return true;
    showToast(`Sign up or Log in (demo PIN: 1234) to ${actionLabel}!`);
    setLoginModalState({ open: true, target: null });
    return false;
  };

  const handleSelectTab = (tabId) => {
    if ((tabId === 'dashboard' || tabId === 'profile') && !requireAuth('open your account')) {
      return;
    }
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pendingIncomingCount = activeStudent
    ? exchanges.filter(
        (ex) => ex.toStudentId === activeStudent.id && ex.status === 'pending'
      ).length
    : 0;

  const getExistingExchange = (peerId) => {
    if (!activeStudent) return null;
    return exchanges.find(
      (ex) =>
        (ex.status === 'pending' || ex.status === 'accepted') &&
        ((ex.fromStudentId === activeStudent.id && ex.toStudentId === peerId) ||
          (ex.toStudentId === activeStudent.id && ex.fromStudentId === peerId))
    );
  };

  const handleRequestSwapClick = (student, match) => {
    if (!requireAuth('send a swap request')) return;
    setSwapTarget({ student, match });
  };

  const handleSendSwap = ({ toStudentId, offeredSkill, requestedSkill, format, note }) => {
    if (!activeStudent) return;
    const newExchange = {
      id: `ex-${Date.now()}`,
      fromStudentId: activeStudent.id,
      toStudentId,
      offeredSkill,
      requestedSkill,
      format,
      note,
      status: 'pending',
      messages: [],
      createdAt: new Date().toISOString(),
    };
    setExchanges((prev) => [newExchange, ...prev]);
    setSwapTarget(null);
    showToast('Skill swap request sent!');
  };

  const handleAcceptExchange = (id) => {
    setExchanges((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, status: 'accepted' } : ex))
    );
    showToast('Exchange accepted! Contact & chat unlocked.');
  };

  const handleRejectExchange = (id) => {
    setExchanges((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, status: 'rejected' } : ex))
    );
    showToast('Exchange request declined.');
  };

  const handleWithdrawExchange = (id) => {
    setExchanges((prev) => prev.filter((ex) => ex.id !== id));
    showToast('Request withdrawn.');
  };

  const handleCompleteExchange = (id, { rating, feedback }) => {
    const target = exchanges.find((ex) => ex.id === id);
    setExchanges((prev) =>
      prev.map((ex) =>
        ex.id === id
          ? {
              ...ex,
              status: 'completed',
              rating,
              feedback,
              completedAt: new Date().toISOString(),
            }
          : ex
      )
    );
    if (target) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === target.fromStudentId || s.id === target.toStudentId
            ? {
                ...s,
                completedSwaps: s.completedSwaps + 1,
                karmaPoints: (s.karmaPoints || 0) + 50,
              }
            : s
        )
      );
    }
    showToast('Exchange Completed! +50 Karma XP earned.');
  };

  const handleSendMessage = (exchangeId, text) => {
    if (!activeStudent) return;
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setExchanges((prev) =>
      prev.map((ex) =>
        ex.id === exchangeId
          ? {
              ...ex,
              messages: [
                ...(ex.messages || []),
                { senderId: activeStudent.id, text, timestamp },
              ],
            }
          : ex
      )
    );
  };

  const handleSaveProfile = (updatedProfile) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === updatedProfile.id ? updatedProfile : s))
    );
    showToast('Profile saved! Smart Matches updated.');
  };

  const handleSignUp = (profileData) => {
    const id = `stu-${Date.now()}`;
    const newStudent = {
      id,
      name: profileData.name,
      password: profileData.password,
      contactNumber: profileData.contactNumber,
      department: profileData.department,
      semester: profileData.semester,
      campus: 'Air University — Karachi Campus',
      mode: profileData.mode,
      availability: profileData.availability,
      bio: profileData.bio,
      avatarStyle: profileData.avatarStyle,
      avatarUrl: profileData.avatarUrl,
      completedSwaps: 0,
      karmaPoints: 50,
      quizResults: {},
      offeredSkills: profileData.offeredSkills,
      desiredSkills: profileData.desiredSkills,
      materials: [],
    };
    const nextStudents = [newStudent, ...students];
    setStudents(nextStudents);
    setActiveStudentId(id);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ students: nextStudents, exchanges, activeStudentId: id })
      );
    } catch {
      // Handled by useEffect fallback
    }
    setShowSignUp(false);
    resetMarketplaceFilters();
    setActiveTab('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Welcome to AR Skill Swap, ${profileData.name}!`);
  };

  const handleLoginSuccess = (id) => {
    setActiveStudentId(id);
    resetMarketplaceFilters();
    setActiveTab('marketplace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const next = students.find((s) => s.id === id);
    if (next) showToast(`Signed in as ${next.name}!`);
  };

  const handleLogout = () => {
    setActiveStudentId(null);
    setRecommendedSkillFilter(null);
    resetMarketplaceFilters();
    setActiveTab('marketplace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Signed out to Guest view.');
  };

  const handleCompleteQuiz = ({ skill, score, stage }) => {
    if (activeStudent) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === activeStudent.id
            ? {
                ...s,
                quizResults: {
                  ...(s.quizResults || {}),
                  [skill]: { score, stage },
                },
              }
            : s
        )
      );
    }
    setRecommendedSkillFilter({ skill, score, stage });
    setActiveTab('matches');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`${skill}: ${stage} (${score}%) — Showing Recommended Peers!`);
  };

  const handleSaveGameResult = ({ skill, score, stage, xpEarned }) => {
    if (activeStudent) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === activeStudent.id
            ? {
                ...s,
                karmaPoints: (s.karmaPoints || 0) + xpEarned,
                quizResults: {
                  ...(s.quizResults || {}),
                  [skill]: { score, stage },
                },
              }
            : s
        )
      );
    }
    setRecommendedSkillFilter({ skill, score, stage });
    setActiveTab('matches');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      activeStudent
        ? `+${xpEarned} Karma XP saved! Showing ${skill} mentors.`
        : `Showing ${skill} mentors! Sign in to save XP.`
    );
  };

  const handleAddMaterial = (material) => {
    if (!requireAuth('upload study materials')) return false;
    setStudents((prev) =>
      prev.map((s) =>
        s.id === activeStudent.id
          ? {
              ...s,
              karmaPoints: (s.karmaPoints || 0) + 25,
              materials: [material, ...(s.materials || [])],
            }
          : s
      )
    );
    showToast('Material published to Skill Vault! +25 Karma XP');
    return true;
  };

  const handleCopySyncLink = async () => {
    try {
      const compactStudents = students.map((s) => ({
        ...s,
        avatarUrl: s.avatarUrl && s.avatarUrl.length > 2000 ? '' : s.avatarUrl,
        materials: (s.materials || []).map((m) =>
          m.fileData?.dataUrl && m.fileData.dataUrl.length > 50000
            ? { ...m, fileData: { name: m.fileData.name, dataUrl: '' } }
            : m
        ),
      }));
      const payload = { students: compactStudents, exchanges };
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
      const url = `${window.location.origin}${window.location.pathname}#sync=${encoded}`;
      await navigator.clipboard.writeText(url);
      showToast('Live Sync Link copied! Open it on another device.');
    } catch {
      showToast('Copy failed — use two browser tabs on this PC for live sync.');
    }
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setStudents(INITIAL_STUDENTS);
    setExchanges(INITIAL_EXCHANGES);
    setActiveStudentId(null);
    setRecommendedSkillFilter(null);
    resetMarketplaceFilters();
    setActiveTab('marketplace');
    showToast('Demo reset to Guest view!');
  };

  const featuredMutual = mutualMatches[0];

  return (
    <div className="min-h-screen bg-[#FAF3C0] text-[#0D0D0D]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        students={students}
        activeStudent={activeStudent}
        onSwitchStudent={(id) => {
          if (activeStudent && id === activeStudent.id) return;
          const next = students.find((s) => s.id === id);
          if (next) setLoginModalState({ open: true, target: next });
        }}
        onOpenLogin={() => setLoginModalState({ open: true, target: null })}
        onOpenSignUp={() => setShowSignUp(true)}
        onLogout={handleLogout}
        onOpenGame={() => setGameOpen(true)}
        pendingIncomingCount={pendingIncomingCount}
        mutualMatchCount={mutualMatches.length}
        onResetDemo={handleResetDemo}
      />

      {/* HOMEPAGE / MARKETPLACE TAB */}
      {activeTab === 'marketplace' && (
        <div>
          {/* 1. CLEAN PERIWINKLE RETRO HERO */}
          <section className="bg-dot-grid relative overflow-hidden border-b-2 border-[#0D0D0D] bg-[#E0E4FF]">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-9 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-11">
              <div className="animate-fade-up lg:col-span-7">
                <span className="inline-block border-2 border-[#0D0D0D] bg-[#F5FF00] px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-[#0D0D0D] shadow-[2px_2px_0px_#0D0D0D]">
                  Welcome to AR Skill Swap · 100% Zero Money
                </span>
                <div className="relative mt-4 inline-block">
                  <DoodleSpark className="animate-pulse absolute -right-8 -top-3 hidden h-7 w-7 sm:block" />
                  <h1 className="font-editorial text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-[#0D0D0D] sm:text-5xl">
                    SWAP SKILLS.{' '}
                    <span className="relative inline-block">
                      GROW TOGETHER.
                      <DoodleUnderline className="mt-0.5 w-full" />
                    </span>
                  </h1>
                </div>
                <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-[#0D0D0D]/80">
                  {activeStudent ? (
                    <>
                      Welcome back,{' '}
                      <span className="bg-[#F5FF00] px-1.5 py-0.5 font-extrabold text-[#0D0D0D]">
                        {activeStudent.name}
                      </span>
                      ! You have <strong>{mutualMatches.length} mutual matches</strong> and{' '}
                      <strong>{pendingIncomingCount} pending swap requests</strong>.
                    </>
                  ) : (
                    <>
                      Trade Graphic Design, Python, Video Editing & more with Air University peers.
                      Sign up in 10 seconds or play <strong>Skill Blitz</strong> to find your
                      perfect mentor.
                    </>
                  )}
                </p>

                {/* Simple 3-Step Strip for Instant Clarity */}
                <div className="mt-4 grid max-w-xl grid-cols-3 gap-2 text-[11px] font-bold">
                  <div className="border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-2">
                    <span className="block text-[10px] font-extrabold text-[#3E4EB8]">STEP 1</span>
                    Sign Up / Login
                  </div>
                  <div className="border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-2">
                    <span className="block text-[10px] font-extrabold text-[#FF6B2B]">STEP 2</span>
                    Play Blitz / Quiz
                  </div>
                  <div className="border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-2">
                    <span className="block text-[10px] font-extrabold text-[#0D9488]">STEP 3</span>
                    Swap 1-on-1 Free
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {!activeStudent ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setShowSignUp(true)}
                        className="brutal-btn inline-flex items-center gap-2 bg-[#0D0D0D] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#F5FF00]"
                      >
                        <UserPlus className="h-4 w-4" />
                        Sign Up Free
                      </button>
                      <button
                        type="button"
                        onClick={() => setLoginModalState({ open: true, target: null })}
                        className="brutal-btn inline-flex items-center gap-2 bg-[#FFFDF2] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0D0D0D]"
                      >
                        <LogIn className="h-4 w-4" />
                        Login (Demo PIN: 1234)
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelectTab('matches')}
                      className="brutal-btn inline-flex items-center gap-2 bg-[#0D0D0D] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#F5FF00]"
                    >
                      <Sparkles className="h-4 w-4" />
                      View My Matches ({mutualMatches.length})
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setGameOpen(true)}
                    className="brutal-btn inline-flex items-center gap-2 bg-[#FF6B2B] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white"
                  >
                    <Gamepad2 className="h-4 w-4" />
                    Play Skill Blitz
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setQuizSkill(
                        activeStudent?.desiredSkills[0]?.name || 'Python Programming'
                      )
                    }
                    className="brutal-btn inline-flex items-center gap-2 bg-[#FFD1B3] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0D0D0D]"
                  >
                    <Award className="h-4 w-4" />
                    Skill Quiz
                  </button>
                </div>
              </div>

              {/* Arched Acid Yellow Showcase + Rotating Starburst */}
              <div className="relative flex justify-center lg:col-span-5">
                <DoodleArrow className="absolute -left-12 bottom-10 hidden h-12 w-20 lg:block" />
                <div className="animate-spin-slow absolute -left-2 -top-4 z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#0D0D0D] bg-[#FF6B2B] p-2 text-center shadow-[3px_3px_0px_#0D0D0D] sm:left-4">
                  <span className="text-[10px] font-extrabold uppercase leading-tight tracking-tight text-white">
                    ZERO MONEY 100% SWAP
                  </span>
                </div>

                <div className="animate-float-arch brutal-box w-full max-w-sm rounded-t-[160px] bg-[#F5FF00] px-6 pb-6 pt-12">
                  <div className="border-2 border-[#0D0D0D] bg-[#0D0D0D] p-4 text-white">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-[#F5FF00]">
                      <span>{activeStudent ? 'Top Mutual Match' : 'Skill Blitz Arena'}</span>
                      <span>{featuredMutual ? `${featuredMutual.match.score}% Match` : '30s Game'}</span>
                    </div>

                    {activeStudent && featuredMutual ? (
                      <div className="mt-3 space-y-3">
                        <div className="flex items-center justify-between gap-2 border-2 border-[#F5FF00] bg-[#1A1A1A] p-3">
                          <div>
                            <p className="text-[10px] font-bold uppercase text-[#FFD1B3]">
                              You Teach
                            </p>
                            <p className="text-xs font-extrabold text-white">
                              {featuredMutual.match.iTeachThem[0]}
                            </p>
                          </div>
                          <ArrowLeftRight className="h-4 w-4 text-[#F5FF00]" />
                          <div className="text-right">
                            <p className="text-[10px] font-bold uppercase text-[#C8E2D6]">
                              {featuredMutual.student.name.split(' ')[0]} Teaches
                            </p>
                            <p className="text-xs font-extrabold text-white">
                              {featuredMutual.match.theyTeachMe[0]}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleRequestSwapClick(
                              featuredMutual.student,
                              featuredMutual.match
                            )
                          }
                          className="brutal-btn flex w-full items-center justify-center gap-1.5 bg-[#FFFDF2] py-2 text-xs font-extrabold uppercase text-[#0D0D0D]"
                        >
                          Propose Instant Swap
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="mt-3 space-y-3">
                        <p className="text-xs leading-relaxed text-white/85">
                          Test your knowledge in a 30-second Skill Blitz, earn Karma XP, and
                          unlock instant peer matches!
                        </p>
                        <button
                          type="button"
                          onClick={() => setGameOpen(true)}
                          className="brutal-btn flex w-full items-center justify-center gap-1.5 bg-[#F5FF00] py-2 text-xs font-extrabold uppercase text-[#0D0D0D]"
                        >
                          <Gamepad2 className="h-3.5 w-3.5" />
                          Launch Skill Blitz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ACTIVE ACCOUNT BAR (Visible right after Sign Up / Sign In) */}
          {activeStudent && (
            <section className="border-b-2 border-[#0D0D0D] bg-[#95D600] py-3">
              <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <AvatarDisplay student={activeStudent} size="sm" />
                  <div>
                    <p className="text-xs font-extrabold uppercase text-[#0D0D0D]">
                      Account Active: {activeStudent.name} · {(activeStudent.completedSwaps || 0) * 50 + (activeStudent.karmaPoints || 0)} Karma XP
                    </p>
                    <p className="text-[11px] font-bold text-[#0D0D0D]/80">
                      Offers: {activeStudent.offeredSkills.map((s) => s.name).join(', ')} · Wants:{' '}
                      {activeStudent.desiredSkills.map((s) => s.name).join(', ')}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectTab('profile')}
                    className="brutal-btn bg-[#FFFDF2] px-3.5 py-1.5 text-xs font-extrabold uppercase text-[#0D0D0D]"
                  >
                    Open My Profile →
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('dashboard')}
                    className={`brutal-btn px-3.5 py-1.5 text-xs font-extrabold uppercase ${
                      pendingIncomingCount > 0
                        ? 'animate-pop bg-[#FF6B2B] text-white'
                        : 'bg-[#0D0D0D] text-[#F5FF00]'
                    }`}
                  >
                    {pendingIncomingCount > 0
                      ? `🔔 ${pendingIncomingCount} New Swap Request! Open →`
                      : 'My Swaps (0)'}
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* 2. JET BLACK MARQUEE TICKER STRIP */}
          <div className="overflow-hidden border-b-2 border-[#0D0D0D] bg-[#0D0D0D] py-3 text-white">
            <div className="animate-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
              <span>★ WELCOME TO AR SKILL SWAP</span>
              <span className="text-[#F5FF00]">★ GRAPHIC DESIGN ↔ PYTHON</span>
              <span>★ SKILL BLITZ KNOWLEDGE GAME</span>
              <span className="text-[#FFD1B3]">★ SELF-LEARNING VAULT</span>
              <span>★ ZERO CURRENCY BARTER</span>
              <span className="text-[#95D600]">★ LIVE MULTI-TAB SYNC</span>
              <span>★ WELCOME TO AR SKILL SWAP</span>
              <span className="text-[#F5FF00]">★ GRAPHIC DESIGN ↔ PYTHON</span>
              <span>★ SKILL BLITZ KNOWLEDGE GAME</span>
              <span className="text-[#FFD1B3]">★ SELF-LEARNING VAULT</span>
              <span>★ ZERO CURRENCY BARTER</span>
              <span className="text-[#95D600]">★ LIVE MULTI-TAB SYNC</span>
            </div>
          </div>

          {/* 3. WARM PEACH ARCHED CATEGORIES BAND */}
          <section className="border-b-2 border-[#0D0D0D] bg-[#FFD1B3] py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="text-center">
                <h2 className="font-editorial text-2xl font-extrabold uppercase text-[#0D0D0D] sm:text-3xl">
                  Browse by Skill Category
                </h2>
                <DoodleSquiggle className="mx-auto mt-1.5 h-3 w-28" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                <button
                  type="button"
                  onClick={resetMarketplaceFilters}
                  className={`brutal-box brutal-box-hover flex flex-col items-center justify-between rounded-t-full p-4 text-center ${
                    selectedCategory === 'All' && !mutualOnly
                      ? 'bg-[#F5FF00]'
                      : 'bg-[#FFFDF2]'
                  }`}
                >
                  <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#0D0D0D] bg-[#0D0D0D] text-[#F5FF00]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <span className="mt-3 w-full border-2 border-[#0D0D0D] bg-[#0D0D0D] py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                    ALL SKILLS
                  </span>
                </button>

                {RETRO_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`brutal-box brutal-box-hover flex flex-col items-center justify-between rounded-t-full p-4 text-center ${
                        cat.bg
                      } ${isActive ? 'ring-4 ring-[#F5FF00]' : ''}`}
                    >
                      <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#0D0D0D] bg-[#FFFDF2] text-[#0D0D0D]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="mt-3 w-full border-2 border-[#0D0D0D] bg-[#0D0D0D] py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                        {cat.short}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 4. CREAM MARKETPLACE SEARCH & CARDS GRID */}
          <section className="mx-auto max-w-7xl space-y-5 px-4 py-8 sm:px-6">
            <div className="brutal-box bg-[#FFFDF2] p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D0D0D]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by skill (e.g., Python, Graphic Designing) or student..."
                    className="w-full border-2 border-[#0D0D0D] bg-[#FAF3C0]/50 py-2.5 pl-10 pr-4 text-sm font-semibold text-[#0D0D0D] placeholder:text-[#0D0D0D]/50 focus:bg-[#E0E4FF]/50 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeStudent && (
                    <button
                      type="button"
                      onClick={() => setMutualOnly((v) => !v)}
                      className={`brutal-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold uppercase ${
                        mutualOnly
                          ? 'bg-[#F5FF00] text-[#0D0D0D]'
                          : 'bg-[#FFFDF2] text-[#0D0D0D]'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Mutual Only
                    </button>
                  )}

                  <div className="flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#C8E2D6] px-3 py-2 text-xs shadow-[3px_3px_0px_#0D0D0D]">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#0D0D0D]" />
                    <select
                      aria-label="Sort peers"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-transparent font-bold uppercase text-[#0D0D0D] focus:outline-none"
                    >
                      {activeStudent && <option value="match">Sort: Best Match</option>}
                      <option value="swaps">Sort: Most Swaps</option>
                      <option value="name">Sort: Name (A–Z)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Quick 1-Click Popular Skill Pills */}
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0D0D0D]/60">
                  Quick Pick:
                </span>
                {['Python', 'Graphic Designing', 'UI/UX', 'Video Editing', 'React', 'Public Speaking'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(searchQuery === tag ? '' : tag)}
                    className={`border border-[#0D0D0D] px-2 py-0.5 text-[10px] font-bold transition-transform hover:-translate-y-0.5 ${
                      searchQuery.toLowerCase() === tag.toLowerCase()
                        ? 'bg-[#F5FF00] text-[#0D0D0D]'
                        : 'bg-[#E0E4FF]/60 text-[#0D0D0D] hover:bg-[#F5FF00]'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {SKILL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`border-2 border-[#0D0D0D] px-2.5 py-1 text-[11px] font-bold uppercase transition-colors ${
                        selectedCategory === cat
                          ? 'bg-[#0D0D0D] text-[#F5FF00]'
                          : 'bg-[#FAF3C0] text-[#0D0D0D] hover:bg-[#E0E4FF]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetMarketplaceFilters}
                    className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-[#FFD6D6] px-2.5 py-1 text-[11px] font-bold uppercase text-[#0D0D0D]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset Filters
                  </button>
                )}
              </div>
            </div>

            {filteredMarketplace.length === 0 ? (
              <div className="brutal-box bg-[#FFFDF2] p-12 text-center">
                <Search className="mx-auto h-8 w-8 text-[#0D0D0D]/40" />
                <h3 className="mt-3 font-editorial text-lg font-bold text-[#0D0D0D]">
                  No matching students found
                </h3>
                <p className="mt-1 text-xs font-medium text-[#0D0D0D]/70">
                  Reset your filters to view all available students.
                </p>
                <button
                  type="button"
                  onClick={resetMarketplaceFilters}
                  className="brutal-btn mt-4 inline-flex items-center gap-1.5 bg-[#F5FF00] px-5 py-2.5 text-xs font-extrabold uppercase text-[#0D0D0D]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredMarketplace.map(({ student, match }, idx) => (
                  <StudentCard
                    key={student.id}
                    index={idx}
                    student={student}
                    match={match}
                    existingExchange={getExistingExchange(student.id)}
                    onRequestSwap={handleRequestSwapClick}
                    onViewProfile={(s) => setProfileTarget({ student: s, match })}
                    onTakeQuiz={(skill) => setQuizSkill(skill)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* RECOMMENDED / SMART MATCHES TAB */}
      {activeTab === 'matches' && (
        <div className="animate-fade-up mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
          <div className="brutal-box flex flex-wrap items-center justify-between gap-4 bg-[#C8E2D6] p-6">
            <div>
              <h1 className="font-editorial text-2xl font-extrabold uppercase text-[#0D0D0D]">
                {activeStudent
                  ? `Recommended For ${activeStudent.name}`
                  : 'Recommended Skill Mentors'}
              </h1>
              <p className="mt-1 text-sm font-medium text-[#0D0D0D]/80">
                Powered by your Skill Blitz / Quiz results and mutual skill pairing.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setGameOpen(true)}
                className="brutal-btn inline-flex items-center gap-1.5 bg-[#FF6B2B] px-4 py-2.5 text-xs font-extrabold uppercase text-white"
              >
                <Gamepad2 className="h-4 w-4" />
                Play Skill Blitz
              </button>
              <button
                type="button"
                onClick={() =>
                  setQuizSkill(
                    activeStudent?.desiredSkills[0]?.name || 'Python Programming'
                  )
                }
                className="brutal-btn inline-flex items-center gap-1.5 bg-[#F5FF00] px-4 py-2.5 text-xs font-bold uppercase text-[#0D0D0D]"
              >
                <Award className="h-4 w-4" />
                Take Quiz
              </button>
            </div>
          </div>

          {recommendedSkillFilter && (
            <section className="brutal-box space-y-4 bg-[#E0E4FF] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-block border-2 border-[#0D0D0D] bg-[#F5FF00] px-2.5 py-0.5 text-[10px] font-extrabold uppercase">
                    Result Match · {recommendedSkillFilter.stage} ({recommendedSkillFilter.score}%)
                  </span>
                  <h2 className="mt-2 font-editorial text-xl font-extrabold uppercase text-[#0D0D0D]">
                    Best Peers for {recommendedSkillFilter.skill}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setRecommendedSkillFilter(null)}
                  className="brutal-btn bg-[#FFFDF2] px-3 py-1.5 text-xs font-bold uppercase text-[#0D0D0D]"
                >
                  Clear Focus
                </button>
              </div>

              {quizRecommendedPeers.length === 0 ? (
                <p className="border-2 border-[#0D0D0D] bg-[#FFFDF2] p-4 text-xs font-semibold text-[#0D0D0D]">
                  No peer currently lists &ldquo;{recommendedSkillFilter.skill}&rdquo; —
                  explore all mentors below!
                </p>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {quizRecommendedPeers.map(({ student, match }, idx) => (
                    <StudentCard
                      key={student.id}
                      index={idx}
                      student={student}
                      match={match}
                      existingExchange={getExistingExchange(student.id)}
                      onRequestSwap={handleRequestSwapClick}
                      onViewProfile={(s) => setProfileTarget({ student: s, match })}
                      onTakeQuiz={(skill) => setQuizSkill(skill)}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {activeStudent ? (
            <>
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#0D0D0D]" />
                  <h2 className="font-editorial text-xl font-bold uppercase text-[#0D0D0D]">
                    2-Way Mutual Matches ({mutualMatches.length})
                  </h2>
                </div>

                {mutualMatches.length === 0 ? (
                  <div className="brutal-box bg-[#FFFDF2] p-8 text-center text-xs font-semibold text-[#0D0D0D]/75">
                    No 2-way mutual matches yet. Add more skills in <strong>PROFILE</strong> to
                    unlock instant pairings.
                  </div>
                ) : (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {mutualMatches.map(({ student, match }, idx) => (
                      <StudentCard
                        key={student.id}
                        index={idx}
                        student={student}
                        match={match}
                        existingExchange={getExistingExchange(student.id)}
                        onRequestSwap={handleRequestSwapClick}
                        onViewProfile={(s) => setProfileTarget({ student: s, match })}
                        onTakeQuiz={(skill) => setQuizSkill(skill)}
                      />
                    ))}
                  </div>
                )}
              </section>

              <section className="space-y-4">
                <h2 className="font-editorial text-xl font-bold uppercase text-[#0D0D0D]">
                  1-Way Skill Opportunities ({oneWayMatches.length})
                </h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {oneWayMatches.map(({ student, match }, idx) => (
                    <StudentCard
                      key={student.id}
                      index={idx}
                      student={student}
                      match={match}
                      existingExchange={getExistingExchange(student.id)}
                      onRequestSwap={handleRequestSwapClick}
                      onViewProfile={(s) => setProfileTarget({ student: s, match })}
                      onTakeQuiz={(skill) => setQuizSkill(skill)}
                    />
                  ))}
                </div>
              </section>
            </>
          ) : (
            <div className="brutal-box bg-[#FFFDF2] p-8 text-center">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                Sign Up or Login to Unlock Personalized 2-Way Mutual Matches
              </h2>
              <p className="mt-1 text-xs font-medium text-[#0D0D0D]/75">
                Once signed in, AR Skill Swap automatically pairs your offered & wanted skills
                with campus peers.
              </p>
              <div className="mt-4 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowSignUp(true)}
                  className="brutal-btn bg-[#0D0D0D] px-5 py-2.5 text-xs font-bold uppercase text-[#F5FF00]"
                >
                  Sign Up Free
                </button>
                <button
                  type="button"
                  onClick={() => setLoginModalState({ open: true, target: null })}
                  className="brutal-btn bg-[#E0E4FF] px-5 py-2.5 text-xs font-bold uppercase text-[#0D0D0D]"
                >
                  Login (PIN: 1234)
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SELF-LEARNING SKILL VAULT TAB */}
      {activeTab === 'vault' && (
        <LearningVaultView
          students={students}
          activeStudent={activeStudent || students[0]}
          onAddMaterial={handleAddMaterial}
        />
      )}

      {/* EXCHANGE DASHBOARD TAB */}
      {activeTab === 'dashboard' && activeStudent && (
        <DashboardView
          activeStudent={activeStudent}
          students={students}
          exchanges={exchanges}
          onAccept={handleAcceptExchange}
          onReject={handleRejectExchange}
          onWithdraw={handleWithdrawExchange}
          onComplete={handleCompleteExchange}
          onSendMessage={handleSendMessage}
          onCopySyncLink={handleCopySyncLink}
        />
      )}

      {/* MY PROFILE TAB */}
      {activeTab === 'profile' && activeStudent && (
        <MyProfileView
          activeStudent={activeStudent}
          onSaveProfile={handleSaveProfile}
          onOpenSignUp={() => setShowSignUp(true)}
          onTakeQuiz={(skill) => setQuizSkill(skill)}
        />
      )}

      {/* Retro Black Footer */}
      <footer className="mt-12 border-t-2 border-[#0D0D0D] bg-[#0D0D0D] py-6 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-xs font-bold uppercase tracking-wider sm:px-6">
          <span>WELCOME TO AR SKILL SWAP · AIRICE &apos;26 (AIR UNIVERSITY KARACHI)</span>
          <span className="text-[#F5FF00]">100% NON-MONETARY PEER SKILL BARTER</span>
        </div>
      </footer>

      {/* Modals */}
      {showSignUp && (
        <SignUpModal
          students={students}
          onClose={() => setShowSignUp(false)}
          onCreate={handleSignUp}
          onSwitchToLogin={(target) => setLoginModalState({ open: true, target })}
        />
      )}

      {loginModalState.open && (
        <LoginModal
          students={students}
          targetStudent={loginModalState.target}
          onClose={() => setLoginModalState({ open: false, target: null })}
          onSuccess={handleLoginSuccess}
          onSwitchToSignUp={() => setShowSignUp(true)}
        />
      )}

      {quizSkill && (
        <SkillQuizModal
          skillName={quizSkill}
          onClose={() => setQuizSkill(null)}
          onCompleteQuiz={handleCompleteQuiz}
        />
      )}

      {gameOpen && (
        <SkillGameModal
          initialSkill={activeStudent?.desiredSkills[0]?.name || 'Python Programming'}
          students={students}
          activeStudent={activeStudent}
          onClose={() => setGameOpen(false)}
          onSaveGameResult={handleSaveGameResult}
        />
      )}

      {swapTarget && activeStudent && (
        <SwapModal
          activeStudent={activeStudent}
          targetStudent={swapTarget.student}
          match={swapTarget.match}
          onClose={() => setSwapTarget(null)}
          onSubmit={handleSendSwap}
        />
      )}

      {profileTarget && (
        <ProfileModal
          student={profileTarget.student}
          match={profileTarget.match}
          existingExchange={getExistingExchange(profileTarget.student.id)}
          onClose={() => setProfileTarget(null)}
          onRequestSwap={handleRequestSwapClick}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className="animate-modal-snap fixed bottom-5 right-5 z-50 flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#F5FF00] px-4 py-3 text-xs font-extrabold uppercase text-[#0D0D0D] shadow-[4px_4px_0px_#0D0D0D]">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
