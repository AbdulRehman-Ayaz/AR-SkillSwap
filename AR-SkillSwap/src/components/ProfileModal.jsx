import { ArrowRight, Award, BookOpen, Clock, MapPin, Phone, X } from 'lucide-react';
import AvatarDisplay from './AvatarDisplay';

export default function ProfileModal({
  student,
  match,
  existingExchange,
  onClose,
  onRequestSwap,
}) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/60 p-4">
      <div className="animate-modal-snap brutal-box max-h-[90vh] w-full max-w-xl overflow-y-auto bg-[#FAF3C0] p-6">
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#0D0D0D] pb-4">
          <div className="flex items-center gap-3.5">
            <AvatarDisplay student={student} size="lg" />
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
                {student.name}
              </h2>
              <p className="text-xs font-bold text-[#0D0D0D]/75">
                {student.department} · {student.semester}
              </p>
              <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[#3E4EB8]">
                {student.campus}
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

        <p className="mt-4 text-sm font-medium leading-relaxed text-[#0D0D0D]">
          {student.bio}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-[#0D0D0D]">
          <span className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {student.mode}
          </span>
          <span className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-1.5">
            <Clock className="h-3.5 w-3.5" />
            {student.availability}
          </span>
          {student.contactNumber && (
            <span className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#E0E4FF] px-3 py-1.5">
              <Phone className="h-3.5 w-3.5" />
              {student.contactNumber}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#95D600] px-3 py-1.5">
            <Award className="h-3.5 w-3.5" />
            {student.completedSwaps} Completed Swaps
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="border-2 border-[#0D0D0D] bg-[#E0E4FF] p-4 shadow-[3px_3px_0px_#0D0D0D]">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
              Skills Offered
            </h3>
            <ul className="mt-2.5 space-y-2">
              {student.offeredSkills.map((s) => (
                <li
                  key={s.name}
                  className="flex items-center justify-between border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-xs"
                >
                  <span className="font-bold text-[#0D0D0D]">{s.name}</span>
                  <span className="bg-[#F5FF00] px-2 py-0.5 text-[10px] font-bold text-[#0D0D0D]">
                    {s.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-2 border-[#0D0D0D] bg-[#FFD1B3] p-4 shadow-[3px_3px_0px_#0D0D0D]">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
              Wants to Learn
            </h3>
            <ul className="mt-2.5 space-y-2">
              {student.desiredSkills.map((s) => (
                <li
                  key={s.name}
                  className="flex items-center justify-between border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-xs"
                >
                  <span className="font-bold text-[#0D0D0D]">{s.name}</span>
                  <span className="text-[10px] font-semibold text-[#0D0D0D]/65">
                    {s.category}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Uploaded Materials */}
        {student.materials && student.materials.length > 0 && (
          <div className="mt-5 border-2 border-[#0D0D0D] bg-[#C8E2D6] p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
              <BookOpen className="h-3.5 w-3.5" />
              Shared Self-Learning Materials
            </h3>
            <div className="mt-2 space-y-2">
              {student.materials.map((m) => (
                <div
                  key={m.id}
                  className="border-2 border-[#0D0D0D] bg-[#FFFDF2] p-3 text-xs"
                >
                  <p className="font-bold text-[#0D0D0D]">{m.title}</p>
                  <p className="mt-1 whitespace-pre-wrap text-[#0D0D0D]/80">{m.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="brutal-btn bg-[#FFFDF2] px-4 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
          >
            Close
          </button>
          {!existingExchange && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSwap(student, match);
              }}
              className="brutal-btn inline-flex items-center gap-1.5 bg-[#0D0D0D] px-4 py-2 text-xs font-bold uppercase text-[#F5FF00]"
            >
              Propose Skill Swap
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
