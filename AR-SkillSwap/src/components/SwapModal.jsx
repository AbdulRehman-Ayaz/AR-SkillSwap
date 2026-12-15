import { useState } from 'react';
import { ArrowRight, ShieldCheck, X } from 'lucide-react';

export default function SwapModal({
  activeStudent,
  targetStudent,
  match,
  onClose,
  onSubmit,
}) {
  const defaultOffered =
    match?.iTeachThem?.[0] || activeStudent.offeredSkills[0]?.name || '';
  const defaultRequested =
    match?.theyTeachMe?.[0] || targetStudent.offeredSkills[0]?.name || '';

  const [offeredSkill, setOfferedSkill] = useState(defaultOffered);
  const [requestedSkill, setRequestedSkill] = useState(defaultRequested);
  const [format, setFormat] = useState(
    targetStudent.mode.includes('On-Campus') ? 'On-Campus' : 'Online'
  );
  const [note, setNote] = useState(
    `Hi ${targetStudent.name.split(' ')[0]}, I'd love to teach you ${defaultOffered} in exchange for learning ${defaultRequested}!`
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!offeredSkill || !requestedSkill) return;
    onSubmit({
      toStudentId: targetStudent.id,
      offeredSkill,
      requestedSkill,
      format,
      note: note.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/60 p-4">
      <div className="animate-modal-snap brutal-box w-full max-w-lg bg-[#E0E4FF] p-6">
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#0D0D0D] pb-4">
          <div>
            <h2 className="font-editorial text-xl font-bold uppercase text-[#0D0D0D]">
              Propose Skill Swap
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-[#0D0D0D]/75">
              Trading skills with <span className="underline">{targetStudent.name}</span>
            </p>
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
          <div className="grid gap-3 border-2 border-[#0D0D0D] bg-[#FAF3C0] p-3.5 sm:grid-cols-2">
            <div className="min-w-0">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0D0D0D]">
                You Will Teach
              </label>
              <select
                value={offeredSkill}
                onChange={(e) => setOfferedSkill(e.target.value)}
                required
                className="mt-1.5 w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-2 text-xs font-bold text-[#0D0D0D] focus:outline-none"
              >
                {activeStudent.offeredSkills.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name} ({s.level})
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0D0D0D]">
                You Will Learn
              </label>
              <select
                value={requestedSkill}
                onChange={(e) => setRequestedSkill(e.target.value)}
                required
                className="mt-1.5 w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-2 text-xs font-bold text-[#0D0D0D] focus:outline-none"
              >
                {targetStudent.offeredSkills.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name} ({s.level})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
              Preferred Session Format
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {['On-Campus', 'Online', 'Flexible'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormat(opt)}
                  className={`brutal-btn px-3 py-2 text-xs font-bold uppercase ${
                    format === opt
                      ? 'bg-[#F5FF00] text-[#0D0D0D]'
                      : 'bg-[#FFFDF2] text-[#0D0D0D]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
              Introduction & Schedule Note
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Suggest a time or share what topics you'd like to cover..."
              className="mt-1.5 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-xs font-medium text-[#0D0D0D] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#C8E2D6] px-3 py-2 text-[11px] font-bold text-[#0D0D0D]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            100% Non-Monetary Barter — zero fees or payments.
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="brutal-btn bg-[#FFFDF2] px-4 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!offeredSkill || !requestedSkill}
              className="brutal-btn inline-flex items-center gap-1.5 bg-[#0D0D0D] px-4 py-2 text-xs font-bold uppercase text-[#F5FF00] disabled:opacity-50"
            >
              Send Swap Request
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
