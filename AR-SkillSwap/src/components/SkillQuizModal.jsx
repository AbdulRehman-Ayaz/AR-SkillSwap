import { useState } from 'react';
import { Award, CheckCircle2, Sparkles, X } from 'lucide-react';
import {
  AVAILABLE_QUIZ_SKILLS,
  getQuizForSkill,
  getStageFromScore,
} from '../data/quizzes';

export default function SkillQuizModal({
  skillName,
  onClose,
  onCompleteQuiz,
}) {
  const [selectedSkill, setSelectedSkill] = useState(
    skillName || AVAILABLE_QUIZ_SKILLS[0]
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const { topic, questions } = getQuizForSkill(selectedSkill);
  const currentQ = questions[currentIdx];

  const handleChangeSkill = (nextSkill) => {
    setSelectedSkill(nextSkill);
    setCurrentIdx(0);
    setAnswers([]);
    setFinished(false);
  };

  const handleSelectOption = (optionIdx) => {
    const updated = [...answers, optionIdx];
    setAnswers(updated);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setFinished(true);
    }
  };

  const correctCount = answers.reduce(
    (acc, ans, idx) => (ans === questions[idx].correctIndex ? acc + 1 : acc),
    0
  );
  const score = Math.round((correctCount / questions.length) * 100);
  const stage = getStageFromScore(score);

  const handleSaveResult = () => {
    onCompleteQuiz({
      skill: topic,
      score,
      stage,
      completedAt: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/65 p-4">
      <div className="animate-modal-snap brutal-box max-h-[90vh] w-full max-w-lg overflow-y-auto bg-[#FAF3C0] p-6">
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#0D0D0D] pb-4">
          <div className="flex-1">
            <span className="inline-block border border-[#0D0D0D] bg-[#F5FF00] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
              Skill Readiness Check
            </span>
            <h2 className="mt-1 font-editorial text-xl font-bold uppercase text-[#0D0D0D]">
              {topic}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="brutal-btn bg-[#FFD6D6] p-1.5 text-[#0D0D0D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Skill Selector so user can test ANY skill */}
        <div className="mt-4">
          <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0D0D0D]">
            Select Skill to Test
          </label>
          <select
            value={selectedSkill}
            onChange={(e) => handleChangeSkill(e.target.value)}
            className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2 text-xs font-bold text-[#0D0D0D] focus:bg-[#E0E4FF] focus:outline-none"
          >
            {AVAILABLE_QUIZ_SKILLS.map((sk) => (
              <option key={sk} value={sk}>
                {sk}
              </option>
            ))}
            {!AVAILABLE_QUIZ_SKILLS.includes(selectedSkill) && (
              <option value={selectedSkill}>{selectedSkill}</option>
            )}
          </select>
        </div>

        {!finished ? (
          <div className="mt-5 space-y-4">
            {/* Animated Progress Bar */}
            <div>
              <div className="mb-1.5 flex justify-between text-[11px] font-bold uppercase text-[#0D0D0D]">
                <span>
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span>{Math.round(((currentIdx + 1) / questions.length) * 100)}%</span>
              </div>
              <div className="h-3 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2]">
                <div
                  style={{
                    width: `${((currentIdx + 1) / questions.length) * 100}%`,
                  }}
                  className="h-full bg-[#3E4EB8] transition-all duration-300"
                />
              </div>
            </div>

            <p className="border-2 border-[#0D0D0D] bg-[#E0E4FF] p-4 text-sm font-bold text-[#0D0D0D]">
              {currentQ.question}
            </p>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className="brutal-btn flex w-full items-center gap-3 bg-[#FFFDF2] px-4 py-3 text-left text-xs font-bold text-[#0D0D0D] hover:bg-[#F5FF00]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center border-2 border-[#0D0D0D] bg-[#0D0D0D] text-[10px] text-[#F5FF00]">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            {/* Score Meter */}
            <div className="border-2 border-[#0D0D0D] bg-[#C8E2D6] p-5 text-center">
              <Award className="mx-auto h-9 w-9 text-[#0D0D0D]" />
              <p className="mt-2 text-xs font-extrabold uppercase tracking-widest text-[#0D0D0D]/70">
                Your Assessed Stage
              </p>
              <h3 className="mt-1 font-editorial text-3xl font-extrabold uppercase text-[#0D0D0D]">
                {stage} · {score}%
              </h3>

              {/* Score Meter Bar */}
              <div className="mt-4">
                <div className="h-5 w-full overflow-hidden border-2 border-[#0D0D0D] bg-[#FFFDF2]">
                  <div
                    style={{ width: `${Math.max(12, score)}%` }}
                    className="h-full bg-[#95D600] transition-all duration-700"
                  />
                </div>
                <div className="mt-1 flex justify-between text-[10px] font-bold uppercase text-[#0D0D0D]">
                  <span>Beginner (0–49%)</span>
                  <span>Intermediate (50–74%)</span>
                  <span>Advanced (75–100%)</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 border-2 border-[#0D0D0D] bg-[#E0E4FF] p-3.5 text-xs font-semibold text-[#0D0D0D]">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Recommended Mentor Level:{' '}
                <strong>
                  {stage === 'Beginner'
                    ? 'Intermediate or Advanced peers'
                    : stage === 'Intermediate'
                    ? 'Advanced peers for project collaboration'
                    : 'Peer-to-peer Advanced co-learning'}
                </strong>
                . Click below to view your instant recommended profiles!
              </span>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="brutal-btn bg-[#FFFDF2] px-4 py-2 text-xs font-bold uppercase"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSaveResult}
                className="brutal-btn inline-flex items-center gap-1.5 bg-[#0D0D0D] px-5 py-2 text-xs font-bold uppercase text-[#F5FF00]"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Save & View Recommended Peers →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
