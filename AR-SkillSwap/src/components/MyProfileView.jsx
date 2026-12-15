import { useEffect, useState } from 'react';
import { Award, Phone, Plus, Save, Trash2, Upload, UserPlus } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/seedData';
import AvatarDisplay from './AvatarDisplay';
import { compressAvatarFile } from '../utils/imageCompress';

const CATEGORIES = SKILL_CATEGORIES.filter((c) => c !== 'All');

export default function MyProfileView({
  activeStudent,
  onSaveProfile,
  onOpenSignUp,
  onTakeQuiz,
}) {
  const [form, setForm] = useState(activeStudent);
  const [newOffer, setNewOffer] = useState({
    name: '',
    category: CATEGORIES[0],
    level: 'Intermediate',
  });
  const [newWant, setNewWant] = useState({
    name: '',
    category: CATEGORIES[1],
  });

  useEffect(() => {
    setForm(activeStudent);
  }, [activeStudent.id]);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const compressed = await compressAvatarFile(file);
    if (compressed) {
      const updated = { ...form, avatarUrl: compressed };
      setForm(updated);
      onSaveProfile(updated);
    }
  };

  // Auto-save immediately when adding/removing skills so nothing is ever lost!
  const handleAddOffer = () => {
    const trimmed = newOffer.name.trim();
    if (!trimmed) return;
    if (form.offeredSkills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
      return;
    }
    const updated = {
      ...form,
      offeredSkills: [...form.offeredSkills, { ...newOffer, name: trimmed }],
    };
    setForm(updated);
    onSaveProfile(updated);
    setNewOffer((prev) => ({ ...prev, name: '' }));
  };

  const handleRemoveOffer = (name) => {
    const updated = {
      ...form,
      offeredSkills: form.offeredSkills.filter((s) => s.name !== name),
    };
    setForm(updated);
    onSaveProfile(updated);
  };

  const handleAddWant = () => {
    const trimmed = newWant.name.trim();
    if (!trimmed) return;
    if (form.desiredSkills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
      return;
    }
    const updated = {
      ...form,
      desiredSkills: [...form.desiredSkills, { ...newWant, name: trimmed }],
    };
    setForm(updated);
    onSaveProfile(updated);
    setNewWant((prev) => ({ ...prev, name: '' }));
  };

  const handleRemoveWant = (name) => {
    const updated = {
      ...form,
      desiredSkills: form.desiredSkills.filter((s) => s.name !== name),
    };
    setForm(updated);
    onSaveProfile(updated);
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSaveProfile(form);
  };

  const quizEntries = Object.entries(form.quizResults || {});

  return (
    <div className="animate-fade-up mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="brutal-box flex flex-wrap items-center justify-between gap-4 bg-[#E0E4FF] p-6">
          <div className="flex items-center gap-4">
            <AvatarDisplay student={form} size="lg" />
            <div>
              <h1 className="font-editorial text-2xl font-bold uppercase text-[#0D0D0D]">
                Manage Student Profile
              </h1>
              <p className="text-xs font-semibold text-[#0D0D0D]/75">
                Skills auto-save immediately and recalculate your Smart Matches.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSignUp}
            className="brutal-btn inline-flex items-center gap-1.5 bg-[#F5FF00] px-4 py-2.5 text-xs font-bold uppercase text-[#0D0D0D]"
          >
            <UserPlus className="h-4 w-4" />
            New Sign Up
          </button>
        </div>

        {/* Avatar Studio */}
        <div className="brutal-box bg-[#FFFDF2] p-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
            Avatar Studio & Profile Picture
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {[0, 1, 2, 3, 4].map((styleIdx) => (
              <button
                key={styleIdx}
                type="button"
                onClick={() => {
                  const updated = { ...form, avatarUrl: '', avatarStyle: styleIdx };
                  setForm(updated);
                  onSaveProfile(updated);
                }}
                className={`border-2 border-[#0D0D0D] p-1 transition-transform hover:scale-105 ${
                  !form.avatarUrl && form.avatarStyle === styleIdx ? 'bg-[#F5FF00]' : 'bg-white'
                }`}
              >
                <AvatarDisplay student={{ avatarStyle: styleIdx }} size="sm" />
              </button>
            ))}

            <label className="brutal-btn inline-flex cursor-pointer items-center gap-1.5 bg-[#E0E4FF] px-3 py-1.5 text-xs font-bold uppercase text-[#0D0D0D]">
              <Upload className="h-3.5 w-3.5" />
              Upload Profile Pic
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        {/* Main Profile Form */}
        <form onSubmit={handleSave} className="space-y-6">
          <div className="brutal-box bg-[#FFFDF2] p-6">
            <h2 className="font-editorial text-lg font-bold uppercase text-[#0D0D0D]">
              Student Information
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full border-2 border-[#0D0D0D] bg-[#FAF3C0]/40 px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:bg-[#E0E4FF]/40 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                  Contact / WhatsApp Number
                </label>
                <div className="relative mt-1.5">
                  <Phone className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0D0D0D]/60" />
                  <input
                    type="tel"
                    value={form.contactNumber || ''}
                    onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full border-2 border-[#0D0D0D] bg-[#FAF3C0]/40 py-2 pl-9 pr-3 text-sm font-medium text-[#0D0D0D] focus:bg-[#E0E4FF]/40 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                  Department / Major
                </label>
                <input
                  type="text"
                  required
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="mt-1.5 w-full border-2 border-[#0D0D0D] bg-[#FAF3C0]/40 px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                  Semester
                </label>
                <input
                  type="text"
                  value={form.semester}
                  onChange={(e) => setForm({ ...form, semester: e.target.value })}
                  className="mt-1.5 w-full border-2 border-[#0D0D0D] bg-[#FAF3C0]/40 px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                  Session Mode
                </label>
                <select
                  value={form.mode}
                  onChange={(e) => setForm({ ...form, mode: e.target.value })}
                  className="mt-1.5 w-full border-2 border-[#0D0D0D] bg-[#FAF3C0]/40 px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
                >
                  <option value="On-Campus & Online">On-Campus & Online</option>
                  <option value="On-Campus">On-Campus</option>
                  <option value="Online">Online</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                  Availability
                </label>
                <input
                  type="text"
                  value={form.availability}
                  onChange={(e) => setForm({ ...form, availability: e.target.value })}
                  className="mt-1.5 w-full border-2 border-[#0D0D0D] bg-[#FAF3C0]/40 px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                  Short Bio
                </label>
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="mt-1.5 w-full border-2 border-[#0D0D0D] bg-[#FAF3C0]/40 px-3 py-2 text-sm font-medium text-[#0D0D0D] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Skills Offered & Desired — Auto-saves on Add/Remove */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="brutal-box min-w-0 bg-[#FFD1B3] p-6">
              <h2 className="font-editorial text-lg font-bold uppercase text-[#0D0D0D]">
                Skills I Can Teach
              </h2>

              <div className="mt-4 space-y-2">
                {form.offeredSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#0D0D0D]">{skill.name}</p>
                      <p className="text-[11px] font-medium text-[#0D0D0D]/65">
                        {skill.category} · {skill.level}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveOffer(skill.name)}
                      className="p-1.5 text-[#0D0D0D]/70 hover:text-[#DC2626]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-t-2 border-[#0D0D0D] pt-4">
                <input
                  type="text"
                  value={newOffer.name}
                  onChange={(e) => setNewOffer({ ...newOffer, name: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddOffer();
                    }
                  }}
                  placeholder="e.g., Python Programming, UI Design"
                  className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-xs font-medium focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newOffer.category}
                    onChange={(e) => setNewOffer({ ...newOffer, category: e.target.value })}
                    className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-2 text-xs font-medium focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <select
                    value={newOffer.level}
                    onChange={(e) => setNewOffer({ ...newOffer, level: e.target.value })}
                    className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-2 text-xs font-medium focus:outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={handleAddOffer}
                  className="brutal-btn flex w-full items-center justify-center gap-1 bg-[#0D0D0D] py-2 text-xs font-bold uppercase text-[#F5FF00]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Offered Skill
                </button>
              </div>
            </div>

            <div className="brutal-box min-w-0 bg-[#C8E2D6] p-6">
              <h2 className="font-editorial text-lg font-bold uppercase text-[#0D0D0D]">
                Skills I Want to Learn
              </h2>

              <div className="mt-4 space-y-2">
                {form.desiredSkills.map((skill) => {
                  const quiz = form.quizResults?.[skill.name];
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-2 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#0D0D0D]">{skill.name}</p>
                        <p className="text-[11px] font-medium text-[#0D0D0D]/65">
                          {quiz ? `Quiz: ${quiz.stage} (${quiz.score}%)` : skill.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onTakeQuiz(skill.name)}
                          className="border border-[#0D0D0D] bg-[#F5FF00] px-2 py-1 text-[10px] font-extrabold uppercase text-[#0D0D0D]"
                        >
                          Quiz
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveWant(skill.name)}
                          className="p-1.5 text-[#0D0D0D]/70 hover:text-[#DC2626]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 space-y-2 border-t-2 border-[#0D0D0D] pt-4">
                <input
                  type="text"
                  value={newWant.name}
                  onChange={(e) => setNewWant({ ...newWant, name: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddWant();
                    }
                  }}
                  placeholder="e.g., Video Editing, Public Speaking"
                  className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-xs font-medium focus:outline-none"
                />
                <select
                  value={newWant.category}
                  onChange={(e) => setNewWant({ ...newWant, category: e.target.value })}
                  className="w-full min-w-0 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-2.5 py-2 text-xs font-medium focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddWant}
                  className="brutal-btn flex w-full items-center justify-center gap-1 bg-[#0D0D0D] py-2 text-xs font-bold uppercase text-[#F5FF00]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Desired Skill
                </button>
              </div>
            </div>
          </div>

          {/* Quiz Readiness Summary */}
          {quizEntries.length > 0 && (
            <div className="brutal-box bg-[#FFFDF2] p-5">
              <h3 className="flex items-center gap-2 font-editorial text-base font-bold uppercase text-[#0D0D0D]">
                <Award className="h-4 w-4" />
                Your Skill Readiness Score Meters
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {quizEntries.map(([skill, res]) => (
                  <div key={skill} className="border-2 border-[#0D0D0D] bg-[#FAF3C0] p-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{skill}</span>
                      <span>
                        {res.stage} · {res.score}%
                      </span>
                    </div>
                    <div className="mt-2 h-3 w-full border border-[#0D0D0D] bg-white">
                      <div
                        style={{ width: `${Math.max(10, res.score)}%` }}
                        className="h-full bg-[#95D600]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="brutal-btn inline-flex items-center gap-2 bg-[#0D0D0D] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#F5FF00]"
            >
              <Save className="h-4 w-4" />
              Save Profile Info
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
