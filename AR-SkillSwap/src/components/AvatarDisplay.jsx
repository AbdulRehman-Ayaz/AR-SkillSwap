import { getInitials } from '../utils/matching';

const SVG_PALETTES = [
  { bg: '#F5FF00', fg: '#0D0D0D', accent: '#FF6B2B' },
  { bg: '#E0E4FF', fg: '#0D0D0D', accent: '#3E4EB8' },
  { bg: '#FFD1B3', fg: '#0D0D0D', accent: '#DC2626' },
  { bg: '#C8E2D6', fg: '#0D0D0D', accent: '#0D9488' },
  { bg: '#FFD6D6', fg: '#0D0D0D', accent: '#A21CAF' },
];

export default function AvatarDisplay({ student, size = 'md' }) {
  const dims =
    size === 'lg'
      ? 'h-14 w-14 text-lg'
      : size === 'sm'
      ? 'h-7 w-7 text-[10px]'
      : 'h-11 w-11 text-sm';

  if (student?.avatarUrl) {
    return (
      <img
        src={student.avatarUrl}
        alt={student.name}
        className={`${dims} shrink-0 border-2 border-[#0D0D0D] object-cover`}
      />
    );
  }

  if (student?.avatarStyle !== undefined && student?.avatarStyle !== null) {
    const pal = SVG_PALETTES[student.avatarStyle % SVG_PALETTES.length];
    return (
      <div
        style={{ backgroundColor: pal.bg }}
        className={`${dims} relative flex shrink-0 items-center justify-center overflow-hidden border-2 border-[#0D0D0D]`}
      >
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <circle cx="32" cy="24" r="12" fill={pal.fg} />
          <path d="M12 60 C12 42, 52 42, 52 60 Z" fill={pal.accent} stroke={pal.fg} strokeWidth="3" />
          <circle cx="28" cy="22" r="2" fill={pal.bg} />
          <circle cx="36" cy="22" r="2" fill={pal.bg} />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${dims} flex shrink-0 items-center justify-center border-2 border-[#0D0D0D] bg-[#0D0D0D] font-editorial font-bold text-[#F5FF00]`}
    >
      {getInitials(student?.name || 'AR')}
    </div>
  );
}
