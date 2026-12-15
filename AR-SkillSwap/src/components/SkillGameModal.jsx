import { useEffect, useState } from 'react';
import {
  Flame,
  Gamepad2,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  X,
} from 'lucide-react';
import {
  AVAILABLE_QUIZ_SKILLS,
  getQuizForSkill,
  getStageFromScore,
} from '../data/quizzes';

export default function SkillGameModal({
  initialSkill,
  students,
  activeStudent,
  onClose,
  onSaveGameResult,
}) {
  const [selectedSkill, setSelectedSkill] = useState(
    initialSkill || AVAILABLE_QUIZ_SKILLS[0]
  );
  const [phase, setPhase] = useState('lobby'); // lobby | playing | finished
  const [timeLeft, setTimeLeft] = useState(30);
  const [qIndex, setQIndex] = useState(0);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong' | null

  const { topic, questions } = getQuizForSkill(selectedSkill);
  const currentQ = questions[qIndex % questions.length];

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    if (timeLeft <= 0) {
      setPhase('finished');
      return undefined;
    }
    const timer = window.setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, timeLeft]);

  const startGame = () => {
    setPhase('playing');
    setTimeLeft(30);
    setQIndex(0);
    setXp(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAnsweredCount(0);
    setFeedback(null);
  };

  const handleAnswer = (optIdx) => {
    if (feedback) return;
    const isCorrect = optIdx === currentQ.correctIndex;
    setAnsweredCount((c) => c + 1);

    if (isCorrect) {
      const nextStreak = streak + 1;
      const earned = 25 * Math.min(nextStreak, 3);
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      setCorrectCount((c) => c + 1);
      setXp((x) => x + earned);
      setFeedback('correct');
    } else {
      setStreak(0);
      setFeedback('wrong');
    }

    window.setTimeout(() => {
      setFeedback(null);
      if (qIndex + 1 >= questions.length) {
        setPhase('finished');
      } else {
        setQIndex((i) => i + 1);
      }
    }, 450);
  };

  const accuracy =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const stage = getStageFromScore(accuracy);

  const leaderboard = [...students]
    .map((s) => ({
      id: s.id,
      name: s.name,
      karma: (s.completedSwaps || 0) * 50 + (s.karmaPoints || 0),
    }))
    .sort((a, b) => b.karma - a.karma)
    .slice(0, 3);

  const handleFinishAndRecommend = () => {
    onSaveGameResult({
      skill: topic,
      score: accuracy,
      stage,
      xpEarned: xp,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/70 p-4">
      <div className="animate-modal-snap brutal-box max-h-[92vh] w-full max-w-xl overflow-y-auto bg-[#FAF3C0] p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#0D0D0D] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center border-2 border-[#0D0D0D] bg-[#F5FF00] text-[#0D0D0D] shadow-[2px_2px_0px_#0D0D0D]">
              <Gamepad2 className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-block border border-[#0D0D0D] bg-[#FF6B2B] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                Knowledge Game · Zero Money
              </span>
              <h2 className="mt-0.5 font-editorial text-xl font-extrabold uppercase text-[#0D0D0D]">
                Skill Blitz Arena
              </h2>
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

        {/* LOBBY PHASE */}
        {phase === 'lobby' && (
          <div className="mt-5 space-y-5">
            <div className="border-2 border-[#0D0D0D] bg-[#E0E4FF] p-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
                How It Works
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#0D0D0D]/80">
                Beat the 30-second clock, stack combo streaks (up to <strong>3x Karma XP</strong>
                ), unlock your Skill Stage, and instantly discover the best campus mentors!
              </p>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
                Choose Your Skill Track
              </label>
              <select
                value={selectedSkill}
                onChange={(e) => setSelectedSkill(e.target.value)}
                className="mt-1.5 w-full border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-2.5 text-sm font-bold text-[#0D0D0D] focus:bg-[#E0E4FF] focus:outline-none"
              >
                {AVAILABLE_QUIZ_SKILLS.map((sk) => (
                  <option key={sk} value={sk}>
                    {sk}
                  </option>
                ))}
              </select>
            </div>

            {/* Campus Karma Leaderboard */}
            <div className="border-2 border-[#0D0D0D] bg-[#C8E2D6] p-4">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-[#0D0D0D]">
                <Trophy className="h-4 w-4" />
                Top Campus Karma Leaders
              </div>
              <div className="mt-2.5 space-y-1.5">
                {leaderboard.map((entry, idx) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between border border-[#0D0D0D] bg-[#FFFDF2] px-3 py-1.5 text-xs font-bold"
                  >
                    <span>
                      #{idx + 1} {entry.name}
                    </span>
                    <span className="bg-[#F5FF00] px-2 py-0.5 text-[11px] font-extrabold">
                      {entry.karma} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={startGame}
              className="brutal-btn flex w-full items-center justify-center gap-2 bg-[#0D0D0D] py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#F5FF00]"
            >
              <Play className="h-4 w-4" />
              Start 30s Skill Blitz!
            </button>
          </div>
        )}

        {/* PLAYING PHASE */}
        {phase === 'playing' && (
          <div className="mt-5 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="flex items-center justify-center gap-1.5 border-2 border-[#0D0D0D] bg-[#FFD6D6] py-2 text-xs font-extrabold">
                <Timer className="h-4 w-4" />
                <span>{timeLeft}s</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 border-2 border-[#0D0D0D] bg-[#F5FF00] py-2 text-xs font-extrabold">
                <Flame className="h-4 w-4" />
                <span>Streak x{Math.max(1, streak)}</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 border-2 border-[#0D0D0D] bg-[#C8E2D6] py-2 text-xs font-extrabold">
                <Trophy className="h-4 w-4" />
                <span>{xp} XP</span>
              </div>
            </div>

            <div
              className={`border-2 border-[#0D0D0D] p-4 transition-colors ${
                feedback === 'correct'
                  ? 'animate-pop bg-[#95D600]'
                  : feedback === 'wrong'
                  ? 'animate-shake bg-[#FFD6D6]'
                  : 'bg-[#E0E4FF]'
              }`}
            >
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0D0D0D]/70">
                {topic} · Question {qIndex + 1} of {questions.length}
              </p>
              <p className="mt-1.5 text-sm font-extrabold text-[#0D0D0D]">
                {currentQ.question}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswer(idx)}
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
        )}

        {/* FINISHED PHASE */}
        {phase === 'finished' && (
          <div className="animate-pop mt-5 space-y-4">
            <div className="border-2 border-[#0D0D0D] bg-[#95D600] p-5 text-center">
              <Trophy className="mx-auto h-10 w-10 text-[#0D0D0D]" />
              <p className="mt-2 text-xs font-extrabold uppercase tracking-widest text-[#0D0D0D]">
                Blitz Complete!
              </p>
              <h3 className="mt-1 font-editorial text-3xl font-extrabold uppercase text-[#0D0D0D]">
                +{xp} Karma XP
              </h3>
              <p className="mt-1 text-xs font-bold text-[#0D0D0D]">
                Accuracy: {accuracy}% ({stage}) · Best Streak: {bestStreak}x
              </p>
            </div>

            <div className="flex items-start gap-2 border-2 border-[#0D0D0D] bg-[#E0E4FF] p-3.5 text-xs font-semibold text-[#0D0D0D]">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {activeStudent
                  ? `Save your ${stage} badge and see peers who teach ${topic} right now!`
                  : `View peers who teach ${topic} right now (Sign Up or Login to save your Karma XP)!`}
              </span>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={startGame}
                className="brutal-btn inline-flex items-center gap-1.5 bg-[#FFFDF2] px-4 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Play Again
              </button>
              <button
                type="button"
                onClick={handleFinishAndRecommend}
                className="brutal-btn bg-[#0D0D0D] px-5 py-2 text-xs font-bold uppercase text-[#F5FF00]"
              >
                See Recommended Peers →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
