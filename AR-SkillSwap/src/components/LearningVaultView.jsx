import { useRef, useState } from 'react';
import { BookOpen, Download, FileText, Plus, Search, Upload } from 'lucide-react';
import AvatarDisplay from './AvatarDisplay';

function getSortTimestamp(mat) {
  if (typeof mat.createdAt === 'number') return mat.createdAt;
  if (typeof mat.id === 'string' && mat.id.startsWith('mat-')) {
    const parsed = Number(mat.id.slice(4));
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
}

export default function LearningVaultView({
  students,
  activeStudent,
  onAddMaterial,
}) {
  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');
  const [skill, setSkill] = useState(
    activeStudent.offeredSkills[0]?.name || 'Graphic Designing'
  );
  const [content, setContent] = useState('');
  const [fileData, setFileData] = useState(null);
  const [fileSizeWarning, setFileSizeWarning] = useState(false);
  const fileInputRef = useRef(null);
  const [justPublished, setJustPublished] = useState(false);

  const allMaterials = students
    .flatMap((s) => (s.materials || []).map((m) => ({ ...m, author: s })))
    .sort((a, b) => getSortTimestamp(b) - getSortTimestamp(a));

  const filtered = allMaterials.filter((m) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      m.title.toLowerCase().includes(q) ||
      m.skill.toLowerCase().includes(q) ||
      m.author.name.toLowerCase().includes(q)
    );
  });

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!title.trim()) setTitle(file.name);
    setFileSizeWarning(file.size > 1.5 * 1024 * 1024);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFileData({ name: file.name, dataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    const finalTitle = title.trim() || fileData?.name || '';
    if (!finalTitle) return;
    const ok = onAddMaterial({
      id: `mat-${Date.now()}`,
      createdAt: Date.now(),
      isNew: true,
      title: finalTitle,
      skill: skill.trim() || 'General',
      type: fileData ? `File (${fileData.name})` : 'Study Notes',
      content: content.trim() || 'Shared self-learning resource.',
      fileData,
    });
    if (ok === false) return;
    setTitle('');
    setContent('');
    setFileData(null);
    setFileSizeWarning(false);
    setSearch('');
    setJustPublished(true);
    window.setTimeout(() => setJustPublished(false), 3000);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="animate-fade-up mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <div className="brutal-box bg-[#C8E2D6] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block border border-[#0D0D0D] bg-[#F5FF00] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
              Self-Learning Hub
            </span>
            <h1 className="mt-2 font-editorial text-2xl font-extrabold uppercase text-[#0D0D0D]">
              Peer Skill Materials & Study Vault
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#0D0D0D]/80">
              Learn independently from peer-uploaded guides, cheatsheets, and files—or upload your
              own skill resources.
            </p>
          </div>
          <BookOpen className="h-10 w-10 text-[#0D0D0D]" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Upload Material Form */}
        <form
          onSubmit={handleUploadSubmit}
          className="brutal-box h-fit space-y-4 bg-[#FFD1B3] p-5 lg:col-span-4"
        >
          <h2 className="font-editorial text-lg font-bold uppercase text-[#0D0D0D]">
            Upload Skill Material
          </h2>
          <div>
            <label className="block text-xs font-bold uppercase text-[#0D0D0D]">
              Resource Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Python Loops Cheatsheet"
              className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-xs font-semibold focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#0D0D0D]">
              Related Skill
            </label>
            <input
              type="text"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-xs font-semibold focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#0D0D0D]">
              Study Notes / Summary
            </label>
            <textarea
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write key steps, tips, or links for self-learners..."
              className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-xs font-medium focus:outline-none"
            />
          </div>

          <div>
            <label className="brutal-btn flex cursor-pointer items-center justify-center gap-2 bg-[#FFFDF2] px-3 py-2 text-xs font-bold uppercase text-[#0D0D0D]">
              <Upload className="h-3.5 w-3.5" />
              {fileData ? `Attached: ${fileData.name}` : 'Attach PDF / Image / File'}
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFilePick}
                className="sr-only"
              />
            </label>
            {fileSizeWarning && (
              <p className="mt-1.5 border border-[#0D0D0D] bg-[#F5FF00] px-2 py-1 text-[10px] font-bold text-[#0D0D0D]">
                Large file (&gt;1.5 MB): works in this session; smaller files also persist after
                page refresh.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="brutal-btn flex w-full items-center justify-center gap-1.5 bg-[#0D0D0D] py-2.5 text-xs font-bold uppercase text-[#F5FF00]"
          >
            <Plus className="h-4 w-4" />
            Publish to Vault
          </button>
          {justPublished && (
            <p className="border-2 border-[#0D0D0D] bg-[#95D600] px-3 py-2 text-center text-xs font-extrabold uppercase text-[#0D0D0D]">
              Published! Shown at the top of the Vault →
            </p>
          )}
        </form>

        {/* Browse Materials */}
        <div className="space-y-4 lg:col-span-8">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D0D0D]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search study materials by skill, title, or author..."
              className="brutal-box w-full bg-[#FFFDF2] py-2.5 pl-10 pr-4 text-sm font-semibold focus:outline-none"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="brutal-box bg-[#FFFDF2] p-10 text-center">
              <p className="font-editorial text-lg font-bold text-[#0D0D0D]">
                No study materials match &ldquo;{search}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="brutal-btn mt-3 bg-[#F5FF00] px-4 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filtered.map((mat, idx) => (
                <div
                  key={mat.id}
                    className="brutal-box brutal-box-hover flex flex-col justify-between bg-[#FFFDF2] p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="border-2 border-[#0D0D0D] bg-[#E0E4FF] px-2 py-0.5 text-[10px] font-extrabold uppercase">
                          {mat.skill}
                        </span>
                        {mat.isNew && (
                          <span className="border-2 border-[#0D0D0D] bg-[#F5FF00] px-1.5 py-0.5 text-[10px] font-extrabold uppercase">
                            NEW
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-[#0D0D0D]/65">
                        <FileText className="h-3 w-3" />
                        {mat.type}
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial text-lg font-bold leading-snug text-[#0D0D0D]">
                      {mat.title}
                    </h3>

                    <pre className="mt-2.5 whitespace-pre-wrap border-l-4 border-[#0D0D0D] bg-[#FAF3C0] p-3 font-grotesk text-xs font-medium leading-relaxed text-[#0D0D0D]">
                      {mat.content}
                    </pre>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t-2 border-[#0D0D0D] pt-3">
                    <div className="flex items-center gap-2">
                      <AvatarDisplay student={mat.author} size="sm" />
                      <span className="text-xs font-bold text-[#0D0D0D]">
                        {mat.author.name}
                      </span>
                    </div>

                    {mat.fileData?.dataUrl && (
                      <a
                        href={mat.fileData.dataUrl}
                        download={mat.fileData.name}
                        className="brutal-btn inline-flex items-center gap-1 bg-[#F5FF00] px-2.5 py-1 text-[11px] font-bold uppercase text-[#0D0D0D]"
                      >
                        <Download className="h-3 w-3" />
                        Download
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
