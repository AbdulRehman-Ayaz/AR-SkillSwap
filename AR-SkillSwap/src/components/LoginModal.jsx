import { useEffect, useState } from 'react';
import { Lock, ShieldCheck, UserPlus, X } from 'lucide-react';
import AvatarDisplay from './AvatarDisplay';

export default function LoginModal({
  students = [],
  targetStudent,
  onClose,
  onSuccess,
  onSwitchToSignUp,
}) {
  const [selectedId, setSelectedId] = useState(
    targetStudent?.id || students[0]?.id || ''
  );

  useEffect(() => {
    if (targetStudent?.id) {
      setSelectedId(targetStudent.id);
    } else if (students.length > 0 && !students.some((s) => s.id === selectedId)) {
      setSelectedId(students[0].id);
    }
  }, [targetStudent, students, selectedId]);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const activeTarget =
    targetStudent || students.find((s) => s.id === selectedId) || students[0];

  if (!activeTarget) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.trim() === (activeTarget.password || '1234')) {
      onSuccess(activeTarget.id);
      onClose();
    } else {
      setError('Incorrect password. Access denied.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/65 p-4">
      <div className="animate-modal-snap brutal-box w-full max-w-md bg-[#FAF3C0] p-6">
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#0D0D0D] pb-4">
          <div className="flex items-center gap-3">
            <AvatarDisplay student={activeTarget} size="md" />
            <div>
              <h2 className="font-editorial text-lg font-bold uppercase text-[#0D0D0D]">
                {targetStudent ? `Unlock ${activeTarget.name}` : 'Login to AR Skill Swap'}
              </h2>
              <p className="text-xs font-semibold text-[#0D0D0D]/70">
                Sign in with your account password
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="brutal-btn bg-[#FFD6D6] p-1.5 text-[#0D0D0D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {!targetStudent && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Select Student Account
              </label>
              <select
                value={selectedId}
                onChange={(e) => {
                  setSelectedId(e.target.value);
                  setError('');
                }}
                className="mt-1.5 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2.5 text-sm font-bold text-[#0D0D0D] focus:bg-[#E0E4FF] focus:outline-none"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.department})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
              Account Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D0D0D]/60" />
              <input
                type="password"
                autoFocus
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Enter password..."
                className="w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] py-2.5 pl-10 pr-3 text-sm font-bold text-[#0D0D0D] focus:bg-[#E0E4FF] focus:outline-none"
              />
            </div>
            {error && (
              <p className="animate-shake mt-1.5 border border-[#0D0D0D] bg-[#FFD6D6] px-2.5 py-1 text-xs font-bold text-[#0D0D0D]">
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#E0E4FF] px-3 py-2 text-[11px] font-bold text-[#0D0D0D]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            Demo seeded accounts use PIN: <span className="bg-[#F5FF00] px-1.5">1234</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {onSwitchToSignUp ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSwitchToSignUp();
                }}
                className="inline-flex items-center gap-1 text-xs font-extrabold uppercase text-[#3E4EB8] underline"
              >
                <UserPlus className="h-3.5 w-3.5" />
                New? Sign Up
              </button>
            ) : (
              <span />
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="brutal-btn bg-[#FFFDF2] px-4 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="brutal-btn bg-[#0D0D0D] px-5 py-2 text-xs font-bold uppercase text-[#F5FF00]"
              >
                Sign In →
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
