import { ArrowRight, BookOpen, CheckCircle2, Clock, MapPin, Sparkles } from 'lucide-react';
import AvatarDisplay from './AvatarDisplay';

const HEADER_COLORS = [
  'bg-[#E0E4FF]',
  'bg-[#C8E2D6]',
  'bg-[#FFD6D6]',
  'bg-[#FFD1B3]',
  'bg-[#FFF099]',
];

export default function StudentCard({
  student,
  match,
  existingExchange,
  onRequestSwap,
  onViewProfile,
  onTakeQuiz,
  index = 0,
}) {
  const firstName = student.name.split(' ')[0];
  const headerBg = HEADER_COLORS[index % HEADER_COLORS.length];
  const materialCount = student.materials?.length || 0;
  const theyTeachMe = match?.theyTeachMe || [];
  const iTeachThem = match?.iTeachThem || [];

  return (
    <article
      className="brutal-box brutal-box-hover group flex flex-col justify-between bg-[#FFFDF2]"
    >
      <div>
        {/* Colored Brutalist Top Strip */}
        <div className={`border-b-2 border-[#0D0D0D] ${headerBg} p-4`}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="transition-transform duration-200 group-hover:rotate-3">
                <AvatarDisplay student={student} size="md" />
              </div>
              <div>
                <h3 className="font-editorial text-lg font-bold leading-tight text-[#0D0D0D]">
                  {student.name}
                </h3>
                <p className="text-xs font-semibold text-[#0D0D0D]/75">
                  {student.department} · {student.semester}
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2 py-0.5 text-[11px] font-bold text-[#0D0D0D]">
              <CheckCircle2 className="h-3 w-3" />
              {student.completedSwaps}
            </span>
          </div>
        </div>

        <div className="p-4">
          {/* Match Banner (only when signed in & matched) */}
          {match?.type === 'mutual' && (
            <div className="mb-3.5 border-2 border-[#0D0D0D] bg-[#F5FF00] px-3 py-2 shadow-[2px_2px_0px_#0D0D0D]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0D0D0D]">
                  <Sparkles className="h-3.5 w-3.5" />
                  2-Way Mutual Match
                </span>
                <span className="border border-[#0D0D0D] bg-[#0D0D0D] px-2 py-0.5 text-[10px] font-bold text-[#F5FF00]">
                  {match.score}%
                </span>
              </div>
              <p className="mt-1 text-[11px] font-semibold text-[#0D0D0D]">
                You teach <span className="underline">{iTeachThem[0]}</span> ↔{' '}
                {firstName} teaches <span className="underline">{theyTeachMe[0]}</span>
              </p>
            </div>
          )}

          {match?.type === 'can-learn' && (
            <div className="mb-3.5 flex items-center justify-between border-2 border-[#0D0D0D] bg-[#C8E2D6] px-3 py-2">
              <span className="text-xs font-bold text-[#0D0D0D]">
                Offers {theyTeachMe[0]}
              </span>
              <span className="text-[11px] font-extrabold text-[#0D0D0D]">{match.score}%</span>
            </div>
          )}

          {match?.type === 'can-teach' && (
            <div className="mb-3.5 flex items-center justify-between border-2 border-[#0D0D0D] bg-[#FFD6D6] px-3 py-2">
              <span className="text-xs font-bold text-[#0D0D0D]">
                Wants {iTeachThem[0]}
              </span>
              <span className="text-[11px] font-extrabold text-[#0D0D0D]">{match.score}%</span>
            </div>
          )}

          {/* Bio */}
          <p className="line-clamp-2 text-xs font-medium leading-relaxed text-[#0D0D0D]/80">
            {student.bio}
          </p>

          {/* Skills Offered */}
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#0D0D0D]/60">
                Offers to Teach
              </p>
              {onTakeQuiz && student.offeredSkills[0] && (
                <button
                  type="button"
                  onClick={() => onTakeQuiz(student.offeredSkills[0].name)}
                  className="text-[10px] font-extrabold uppercase text-[#3E4EB8] underline hover:text-[#0D0D0D]"
                >
                  Test My Level
                </button>
              )}
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {student.offeredSkills.map((skill) => {
                const isMatched = theyTeachMe.includes(skill.name);
                return (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center gap-1 border-2 border-[#0D0D0D] px-2 py-0.5 text-xs font-bold ${
                      isMatched
                        ? 'bg-[#95D600] text-[#0D0D0D]'
                        : 'bg-[#E0E4FF] text-[#0D0D0D]'
                    }`}
                  >
                    {skill.name}
                    <span className="text-[10px] font-medium opacity-75">
                      · {skill.level}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Skills Wanted */}
          <div className="mt-3.5">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#0D0D0D]/60">
              Wants to Learn
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {student.desiredSkills.map((skill) => {
                const isMatched = iTeachThem.includes(skill.name);
                return (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center border-2 border-[#0D0D0D] px-2 py-0.5 text-xs font-bold ${
                      isMatched
                        ? 'bg-[#FFD1B3] text-[#0D0D0D]'
                        : 'bg-[#FFFDF2] text-[#0D0D0D]'
                    }`}
                  >
                    {skill.name}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t-2 border-[#0D0D0D] bg-[#FAF3C0]/60 p-4">
        <div className="mb-3 flex items-center justify-between text-[11px] font-semibold text-[#0D0D0D]/80">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {student.mode}
          </span>
          <span className="inline-flex items-center gap-1">
            {materialCount > 0 ? (
              <>
                <BookOpen className="h-3.5 w-3.5" />
                {materialCount} guide{materialCount > 1 ? 's' : ''}
              </>
            ) : (
              <>
                <Clock className="h-3.5 w-3.5" />
                {student.availability.split(',')[0]}
              </>
            )}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onViewProfile(student)}
            className="brutal-btn flex-1 bg-[#FFFDF2] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#0D0D0D]"
          >
            Details
          </button>

          {existingExchange ? (
            <span
              className={`inline-flex flex-1 items-center justify-center border-2 border-[#0D0D0D] px-3 py-2 text-xs font-bold uppercase ${
                existingExchange.status === 'accepted'
                  ? 'bg-[#95D600] text-[#0D0D0D]'
                  : 'bg-[#FFD1B3] text-[#0D0D0D]'
              }`}
            >
              {existingExchange.status === 'accepted' ? 'Active Swap' : 'Pending'}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onRequestSwap(student, match)}
              className="brutal-btn group/btn inline-flex flex-1 items-center justify-center gap-1.5 bg-[#0D0D0D] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#F5FF00]"
            >
              Swap
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-1" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
