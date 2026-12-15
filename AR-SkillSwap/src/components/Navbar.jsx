import {
  ArrowLeftRight,
  BookOpen,
  Gamepad2,
  Home,
  LogIn,
  LogOut,
  RotateCcw,
  Sparkles,
  UserCircle2,
  UserPlus,
} from 'lucide-react';
import AvatarDisplay from './AvatarDisplay';

export default function Navbar({
  activeTab,
  onSelectTab,
  students,
  activeStudent,
  onSwitchStudent,
  onOpenLogin,
  onOpenSignUp,
  onLogout,
  onOpenGame,
  pendingIncomingCount,
  mutualMatchCount,
  onResetDemo,
}) {
  const navItems = [
    { id: 'marketplace', label: 'HOME', icon: Home },
    {
      id: 'matches',
      label: 'MATCHES',
      icon: Sparkles,
      badge: activeStudent && mutualMatchCount > 0 ? mutualMatchCount : null,
      badgeStyle: 'bg-[#F5FF00] text-[#0D0D0D] border border-[#0D0D0D]',
    },
    { id: 'vault', label: 'VAULT', icon: BookOpen },
    {
      id: 'dashboard',
      label: 'SWAPS',
      icon: ArrowLeftRight,
      badge: activeStudent && pendingIncomingCount > 0 ? pendingIncomingCount : null,
      badgeStyle: 'bg-[#FF6B2B] text-white border border-[#0D0D0D]',
    },
    { id: 'profile', label: 'PROFILE', icon: UserCircle2 },
  ];

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#0D0D0D] bg-[#FFFDF2]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('marketplace')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden border-2 border-[#0D0D0D] bg-white shadow-[2px_2px_0px_#0D0D0D] transition-transform duration-150 group-hover:-translate-y-0.5">
            <img
              src="/ar-logo.png"
              alt="AR Skill Swap Logo"
              className="h-full w-full object-contain p-0.5"
            />
          </div>
          <div>
            <span className="block font-editorial text-lg font-extrabold uppercase leading-none tracking-tight text-[#0D0D0D]">
              AR SKILL SWAP
            </span>
            <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-widest text-[#0D0D0D]/65">
              Zero-Money Peer Exchange
            </span>
          </div>
        </button>

        {/* Simple Navigation Tabs */}
        <nav className="order-3 flex w-full items-center gap-1 overflow-x-auto border-t-2 border-[#0D0D0D] pt-2 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 border-2 px-2.5 py-1.5 text-[11px] font-bold tracking-wider transition-all duration-150 ${
                  isActive
                    ? 'border-[#0D0D0D] bg-[#F5FF00] text-[#0D0D0D] shadow-[2px_2px_0px_#0D0D0D]'
                    : 'border-transparent text-[#0D0D0D] hover:border-[#0D0D0D] hover:bg-[#E0E4FF]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
                {item.badge !== null && item.badge !== undefined && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.5 text-[10px] font-extrabold leading-none ${item.badgeStyle}`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenGame}
            className="ml-1 inline-flex shrink-0 items-center gap-1 border-2 border-[#0D0D0D] bg-[#FF6B2B] px-2.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-[2px_2px_0px_#0D0D0D] transition-transform hover:-translate-y-0.5"
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            <span>BLITZ</span>
          </button>
        </nav>

        {/* Right Actions: Guest vs Signed-In */}
        <div className="order-2 flex items-center gap-2 lg:order-3">
          {!activeStudent ? (
            <>
              <button
                type="button"
                onClick={onOpenLogin}
                className="brutal-btn inline-flex items-center gap-1.5 bg-[#E0E4FF] px-3 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
              >
                <LogIn className="h-3.5 w-3.5" />
                Login
              </button>
              <button
                type="button"
                onClick={onOpenSignUp}
                className="brutal-btn inline-flex items-center gap-1.5 bg-[#0D0D0D] px-3 py-2 text-xs font-bold uppercase text-[#F5FF00]"
              >
                <UserPlus className="h-3.5 w-3.5" />
                Sign Up
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#E0E4FF] px-2 py-1 shadow-[2px_2px_0px_#0D0D0D]">
                <AvatarDisplay student={activeStudent} size="sm" />
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#0D0D0D]/70">
                    Signed In
                  </span>
                  <select
                    aria-label="Switch active student"
                    value={activeStudent.id}
                    onChange={(e) => onSwitchStudent(e.target.value)}
                    className="max-w-[105px] cursor-pointer truncate bg-transparent pr-1 text-xs font-bold text-[#0D0D0D] focus:outline-none"
                  >
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogout}
                title="Log out to Guest view"
                className="brutal-btn inline-flex h-9 w-9 items-center justify-center bg-[#FFFDF2] text-[#0D0D0D]"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onResetDemo}
            title="Reset demo data"
            className="brutal-btn inline-flex h-9 w-9 items-center justify-center bg-[#FFD6D6] text-[#0D0D0D]"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
