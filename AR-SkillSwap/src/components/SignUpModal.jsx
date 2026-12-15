import { useState } from 'react';
import { Lock, LogIn, Phone, Plus, Trash2, Upload, UserPlus, X } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/seedData';
import AvatarDisplay from './AvatarDisplay';
import { compressAvatarFile } from '../utils/imageCompress';

const CATEGORIES = SKILL_CATEGORIES.filter((c) => c !== 'All');

export default function SignUpModal({
  students = [],
  onClose,
  onCreate,
  onSwitchToLogin,
}) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [department, setDepartment] = useState('BS Computer Science');
  const [semester, setSemester] = useState('4th Semester');
  const [mode, setMode] = useState('On-Campus & Online');
  const [availability, setAvailability] = useState('Mon–Thu, 2:00 PM – 5:00 PM');
  const [bio, setBio] = useState('');
  const [avatarStyle, setAvatarStyle] = useState(0);
  const [avatarUrl, setAvatarUrl] = useState('');
  const [duplicateAccount, setDuplicateAccount] = useState(null);

  const [offeredSkills, setOfferedSkills] = useState([]);
  const [desiredSkills, setDesiredSkills] = useState([]);

  const [offerInput, setOfferInput] = useState('');
  const [offerCategory, setOfferCategory] = useState(CATEGORIES[0]);
  const [offerLevel, setOfferLevel] = useState('Intermediate');

  const [wantInput, setWantInput] = useState('');
  const [wantCategory, setWantCategory] = useState(CATEGORIES[1]);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const compressed = await compressAvatarFile(file);
    if (compressed) setAvatarUrl(compressed);
  };

  const addOffer = () => {
    const val = offerInput.trim();
    if (!val) return;
    if (offeredSkills.some((s) => s.name.toLowerCase() === val.toLowerCase())) return;
    setOfferedSkills((prev) => [
      ...prev,
      { name: val, category: offerCategory, level: offerLevel },
    ]);
    setOfferInput('');
  };

  const addWant = () => {
    const val = wantInput.trim();
    if (!val) return;
    if (desiredSkills.some((s) => s.name.toLowerCase() === val.toLowerCase())) return;
    setDesiredSkills((prev) => [...prev, { name: val, category: wantCategory }]);
    setWantInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = contactNumber.trim();
    if (!cleanName || !password.trim()) return;

    // Prevent duplicate sign-up if account already exists — direct user to Sign In
    const existing = students.find(
      (s) =>
        s.name.trim().toLowerCase() === cleanName.toLowerCase() ||
        (cleanPhone &&
          s.contactNumber &&
          s.contactNumber.replace(/\s+/g, '') === cleanPhone.replace(/\s+/g, ''))
    );
    if (existing) {
      setDuplicateAccount(existing);
      return;
    }

    const finalOffered =
      offeredSkills.length > 0
        ? offeredSkills
        : offerInput.trim()
        ? [{ name: offerInput.trim(), category: offerCategory, level: offerLevel }]
        : [{ name: 'Graphic Designing', category: 'Design & Creative', level: 'Intermediate' }];

    const finalDesired =
      desiredSkills.length > 0
        ? desiredSkills
        : wantInput.trim()
        ? [{ name: wantInput.trim(), category: wantCategory }]
        : [{ name: 'Python Programming', category: 'Programming & Tech' }];

    onCreate({
      name: cleanName,
      password: password.trim(),
      contactNumber: cleanPhone || '+92 300 0000000',
      department: department.trim() || 'BS Computer Science',
      semester: semester.trim() || '1st Semester',
      mode,
      availability: availability.trim() || 'Flexible',
      bio:
        bio.trim() ||
        'Air University student ready to trade skills and learn collaboratively.',
      avatarStyle,
      avatarUrl,
      offeredSkills: finalOffered,
      desiredSkills: finalDesired,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/65 p-4">
      <div className="animate-modal-snap brutal-box max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-[#FAF3C0] p-6">
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#0D0D0D] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border-2 border-[#0D0D0D] bg-[#F5FF00] text-[#0D0D0D]">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-editorial text-xl font-bold uppercase tracking-tight text-[#0D0D0D]">
                Sign Up — Join AR Skill Swap
              </h2>
              <p className="text-xs font-semibold text-[#0D0D0D]/75">
                Create your account once; next time use Sign In with your password.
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

        {duplicateAccount && (
          <div className="animate-shake mt-4 flex flex-wrap items-center justify-between gap-3 border-2 border-[#0D0D0D] bg-[#FFD6D6] p-3.5">
            <p className="text-xs font-bold text-[#0D0D0D]">
              Account already exists for <strong>{duplicateAccount.name}</strong>! Please
              Sign In instead.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSwitchToLogin(duplicateAccount);
              }}
              className="brutal-btn inline-flex items-center gap-1.5 bg-[#0D0D0D] px-3.5 py-1.5 text-xs font-bold uppercase text-[#F5FF00]"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In as {duplicateAccount.name.split(' ')[0]} →
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Avatar Studio + Photo Upload */}
          <div className="border-2 border-[#0D0D0D] bg-[#E0E4FF] p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
              1. Choose Custom Avatar or Upload Photo
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <AvatarDisplay
                student={{ name: name || 'AR', avatarStyle, avatarUrl }}
                size="lg"
              />

              <div className="flex flex-wrap items-center gap-2">
                {[0, 1, 2, 3, 4].map((styleIdx) => (
                  <button
                    key={styleIdx}
                    type="button"
                    onClick={() => {
                      setAvatarUrl('');
                      setAvatarStyle(styleIdx);
                    }}
                    className={`border-2 border-[#0D0D0D] p-0.5 transition-transform hover:scale-105 ${
                      !avatarUrl && avatarStyle === styleIdx
                        ? 'ring-2 ring-[#0D0D0D] bg-[#F5FF00]'
                        : 'bg-white'
                    }`}
                  >
                    <AvatarDisplay student={{ avatarStyle: styleIdx }} size="sm" />
                  </button>
                ))}

                <label className="brutal-btn inline-flex cursor-pointer items-center gap-1.5 bg-[#FFFDF2] px-3 py-1.5 text-xs font-bold uppercase text-[#0D0D0D]">
                  <Upload className="h-3.5 w-3.5" />
                  Upload Pic
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Basic Info + Password */}
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setDuplicateAccount(null);
                }}
                placeholder="e.g., Sara Khan"
                className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:bg-[#E0E4FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Account Password *
              </label>
              <div className="relative mt-1">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0D0D0D]/60" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                  className="w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] py-2 pl-9 pr-3 text-sm font-medium text-[#0D0D0D] focus:bg-[#E0E4FF] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Contact / WhatsApp Number *
              </label>
              <div className="relative mt-1">
                <Phone className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0D0D0D]/60" />
                <input
                  type="tel"
                  required
                  value={contactNumber}
                  onChange={(e) => {
                    setContactNumber(e.target.value);
                    setDuplicateAccount(null);
                  }}
                  placeholder="+92 300 1234567"
                  className="w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] py-2 pl-9 pr-3 text-sm font-medium text-[#0D0D0D] focus:bg-[#E0E4FF] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Department *
              </label>
              <input
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Semester
              </label>
              <input
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Session Mode
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
              >
                <option value="On-Campus & Online">On-Campus & Online</option>
                <option value="On-Campus">On-Campus</option>
                <option value="Online">Online</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Availability
              </label>
              <input
                type="text"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Short Bio
              </label>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell peers what you enjoy building or teaching..."
                className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
              />
            </div>
          </div>

          {/* Skills Offered & Wanted */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="min-w-0 border-2 border-[#0D0D0D] bg-[#FFD1B3] p-4 shadow-[3px_3px_0px_#0D0D0D]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Skills You Offer
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {offeredSkills.map((s) => (
                  <span
                    key={s.name}
                    className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-[#F5FF00] px-2 py-1 text-[11px] font-bold text-[#0D0D0D]"
                  >
                    {s.name}
                    <button
                      type="button"
                      onClick={() =>
                        setOfferedSkills((prev) => prev.filter((x) => x.name !== s.name))
                      }
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="mt-3 space-y-2">
                <input
                  type="text"
                  value={offerInput}
                  onChange={(e) => setOfferInput(e.target.value)}
                  placeholder="e.g., Graphic Designing"
                  className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-1.5 text-xs font-medium focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-1.5">
                  <select
                    value={offerCategory}
                    onChange={(e) => setOfferCategory(e.target.value)}
                    className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2 py-1.5 text-[11px] font-medium focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <select
                    value={offerLevel}
                    onChange={(e) => setOfferLevel(e.target.value)}
                    className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2 py-1.5 text-[11px] font-medium focus:outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={addOffer}
                  className="brutal-btn flex w-full items-center justify-center gap-1 bg-[#0D0D0D] py-1.5 text-xs font-bold uppercase text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Offered Skill
                </button>
              </div>
            </div>

            <div className="min-w-0 border-2 border-[#0D0D0D] bg-[#C8E2D6] p-4 shadow-[3px_3px_0px_#0D0D0D]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Skills You Want to Learn
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {desiredSkills.map((s) => (
                  <span
                    key={s.name}
                    className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-[#E0E4FF] px-2 py-1 text-[11px] font-bold text-[#0D0D0D]"
                  >
                    {s.name}
                    <button
                      type="button"
                      onClick={() =>
                        setDesiredSkills((prev) => prev.filter((x) => x.name !== s.name))
                      }
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="mt-3 space-y-2">
                <input
                  type="text"
                  value={wantInput}
                  onChange={(e) => setWantInput(e.target.value)}
                  placeholder="e.g., Python Programming"
                  className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-1.5 text-xs font-medium focus:outline-none"
                />
                <select
                  value={wantCategory}
                  onChange={(e) => setWantCategory(e.target.value)}
                  className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2 py-1.5 text-[11px] font-medium focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={addWant}
                  className="brutal-btn flex w-full items-center justify-center gap-1 bg-[#0D0D0D] py-1.5 text-xs font-bold uppercase text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Desired Skill
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#0D0D0D] pt-4">
            {onSwitchToLogin ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSwitchToLogin(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-extrabold uppercase text-[#3E4EB8] underline"
              >
                <LogIn className="h-3.5 w-3.5" />
                Already have an account? Sign In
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
                className="brutal-btn inline-flex items-center gap-1.5 bg-[#0D0D0D] px-5 py-2 text-xs font-bold uppercase text-[#F5FF00]"
              >
                <UserPlus className="h-3.5 w-3.5" />
                Complete Sign Up →
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
