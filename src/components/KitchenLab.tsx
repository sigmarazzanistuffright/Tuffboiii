import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import {
  HighlightedTerm,
  LanguageId,
  RecipeLesson,
  ScriptDisplayMode,
} from '../types/curriculum';
import { playTimerChime, speakNativePhrase } from '../utils/speech';

interface KitchenLabProps {
  lessons: RecipeLesson[];
  lesson: RecipeLesson;
  completedStepIds: string[];
  completedLessonIds: LanguageId[];
  onSelectLesson: (id: LanguageId) => void;
  onToggleStepComplete: (stepId: string) => void;
  onToggleLessonCooked: (lessonId: LanguageId) => void;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatScaledAmount(amount: number, multiplier: number): string {
  const scaled = amount * multiplier;
  if (Number.isInteger(scaled)) return String(scaled);
  return scaled.toFixed(1).replace(/\.0$/, '');
}

export function KitchenLab({
  lessons,
  lesson,
  completedStepIds,
  completedLessonIds,
  onSelectLesson,
  onToggleStepComplete,
  onToggleLessonCooked,
}: KitchenLabProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [servingMultiplier, setServingMultiplier] = useState<1 | 2 | 4>(1);
  const [scriptMode, setScriptMode] =
    useState<ScriptDisplayMode>('native-romanized');
  const [checkedIngredientIds, setCheckedIngredientIds] = useState<string[]>([]);
  const [selectedTerm, setSelectedTerm] = useState<HighlightedTerm | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const currentStep = lesson.steps[stepIndex] || lesson.steps[0];
  const [secondsLeft, setSecondsLeft] = useState(currentStep.timerSeconds);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerFinished, setTimerFinished] = useState(false);

  // Reset step index and timer when lesson changes
  useEffect(() => {
    setStepIndex(0);
    setSelectedTerm(lesson.steps[0]?.highlightedTerms[0] ?? null);
    setSecondsLeft(lesson.steps[0]?.timerSeconds ?? 180);
    setTimerRunning(false);
    setTimerFinished(false);
  }, [lesson.id, lesson.steps]);

  // Update timer when switching steps
  useEffect(() => {
    setSecondsLeft(currentStep.timerSeconds);
    setTimerRunning(false);
    setTimerFinished(false);
    setSelectedTerm(currentStep.highlightedTerms[0] ?? null);
  }, [currentStep]);

  // Countdown interval
  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setTimerRunning(false);
          setTimerFinished(true);
          playTimerChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const handleSpeak = (id: string, text: string, rate = 0.9) => {
    speakNativePhrase({
      text,
      lang: lesson.languageCode,
      rate,
      onStart: () => setSpeakingId(id),
      onEnd: () => setSpeakingId((curr) => (curr === id ? null : curr)),
    });
  };

  const toggleIngredient = (id: string) => {
    setCheckedIngredientIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCompleteAndNext = () => {
    if (!completedStepIds.includes(currentStep.id)) {
      onToggleStepComplete(currentStep.id);
    }
    if (stepIndex < lesson.steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    }
  };

  const isLessonCooked = completedLessonIds.includes(lesson.id);
  const currentServings = lesson.servingsBase * servingMultiplier;
  const lessonCompletedStepsCount = lesson.steps.filter((s) =>
    completedStepIds.includes(s.id)
  ).length;

  return (
    <section
      id="kitchen-lab"
      className="border-y border-slate-200 bg-white py-14"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-emerald-700 mb-2">
              03. Interactive Kitchen Lab
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900">
              {lesson.dishName}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              <span>{lesson.language}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span>{lesson.nativeDishName}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span>Grammar focus: {lesson.grammarFocus}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Script display mode"
              className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-lg"
            >
              {(
                [
                  { id: 'native-romanized', label: 'Native + Guide' },
                  { id: 'native-only', label: 'Native Only' },
                  { id: 'bilingual', label: 'Full Bilingual' },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setScriptMode(mode.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    scriptMode === mode.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onToggleLessonCooked(lesson.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isLessonCooked
                  ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-white border-slate-300 text-slate-900 hover:border-slate-400'
              }`}
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isLessonCooked ? 'Dish Completed' : 'Mark Dish Cooked'}</span>
            </button>
          </div>
        </div>

        {/* Quick Lesson Switcher Rail */}
        <div
          role="tablist"
          aria-label="Switch active recipe language"
          className="flex items-center gap-2 overflow-x-auto py-4 border-b border-slate-200"
        >
          {lessons.map((item) => {
            const active = item.id === lesson.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onSelectLesson(item.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {item.language}: {item.dishName}
              </button>
            );
          })}
        </div>

        {/* Two-Zone Sandbox Layout (65% Interactive Stage / 35% Mise en Place Deck) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Zone: Guided Step & Language Stage */}
          <div className="lg:col-span-8 space-y-6">
            {/* Step Progress Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {lesson.steps.map((step, idx) => {
                const isActive = idx === stepIndex;
                const isDone = completedStepIds.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setStepIndex(idx)}
                    className={`p-3 rounded-lg border text-left transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-emerald-50/70 border-emerald-700 text-slate-900'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono tabular-nums font-medium">
                        Step 0{idx + 1}
                      </span>
                      {isDone && (
                        <Check
                          className="w-3.5 h-3.5 text-emerald-700 shrink-0"
                          aria-label="Completed"
                        />
                      )}
                    </div>
                    <p className="text-xs font-medium text-slate-900 mt-1 truncate">
                      {step.title.replace(/^\d+\.\s*/, '')}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Step Linguistic Stage */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-500 tabular-nums">
                    Step {stepIndex + 1} of {lesson.steps.length} ·{' '}
                    {lessonCompletedStepsCount} completed
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-slate-900 mt-1">
                    {currentStep.title}
                  </h3>
                </div>

                {/* Live Step Kitchen Timer */}
                <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2">
                  <span
                    className={`font-mono text-base font-medium tabular-nums pr-2 ${
                      timerFinished
                        ? 'text-amber-700'
                        : timerRunning
                          ? 'text-emerald-700'
                          : 'text-slate-900'
                    }`}
                  >
                    {formatClock(secondsLeft)}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setTimerFinished(false);
                      setTimerRunning((prev) => !prev);
                    }}
                    aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
                    className="w-8 h-8 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {timerRunning ? (
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setTimerFinished(false);
                      setSecondsLeft(currentStep.timerSeconds);
                    }}
                    aria-label="Reset timer"
                    className="w-8 h-8 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTimerFinished(false);
                      setSecondsLeft((prev) => prev + 60);
                    }}
                    className="px-2 h-8 text-xs font-mono font-medium rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    +1m
                  </button>
                </div>
              </div>

              {timerFinished && (
                <p
                  role="status"
                  className="mt-4 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2"
                >
                  Step timer complete — check your pan and move to the next stage.
                </p>
              )}

              {/* Native Sentence + Audio Playback */}
              <div className="mt-6">
                <p
                  dir={
                    lesson.id === 'arabic' ||
                    lesson.id === 'hebrew' ||
                    lesson.id === 'persian'
                      ? 'rtl'
                      : 'ltr'
                  }
                  className="font-display text-2xl sm:text-3xl font-medium text-slate-900 leading-snug"
                >
                  {currentStep.nativeInstruction}
                </p>

                {scriptMode !== 'native-only' && (
                  <p className="mt-3 text-sm font-mono text-emerald-800">
                    {currentStep.romanizedInstruction}
                  </p>
                )}

                {scriptMode === 'bilingual' && (
                  <p className="mt-3 text-base text-slate-700 leading-relaxed">
                    {currentStep.englishInstruction}
                  </p>
                )}

                {scriptMode !== 'bilingual' && (
                  <details className="mt-4 group">
                    <summary className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer select-none inline-flex items-center gap-1.5">
                      Reveal English translation
                    </summary>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      {currentStep.englishInstruction}
                    </p>
                  </details>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        `step-${currentStep.id}-normal`,
                        currentStep.nativeInstruction,
                        0.9
                      )
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors duration-150 cursor-pointer ${
                      speakingId === `step-${currentStep.id}-normal`
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-900 border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Listen (1.0x)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        `step-${currentStep.id}-slow`,
                        currentStep.nativeInstruction,
                        0.68
                      )
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 cursor-pointer ${
                      speakingId === `step-${currentStep.id}-slow`
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Slow Practice (0.7x)</span>
                  </button>
                </div>
              </div>

              {/* Interactive Key Vocabulary Tokens */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-xs font-medium text-slate-500 mb-3">
                  Tap a kitchen term to inspect pronunciation &amp; role
                </p>

                <div className="flex flex-wrap gap-2">
                  {currentStep.highlightedTerms.map((termObj) => {
                    const isPicked = selectedTerm?.term === termObj.term;
                    return (
                      <button
                        key={termObj.term}
                        type="button"
                        onClick={() => {
                          setSelectedTerm(termObj);
                          handleSpeak(
                            `term-${termObj.term}`,
                            termObj.term,
                            0.85
                          );
                        }}
                        className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer ${
                          isPicked
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-700/50'
                        }`}
                      >
                        {termObj.term}
                      </button>
                    );
                  })}
                </div>

                {selectedTerm && (
                  <div className="mt-4 p-4 bg-white border border-slate-200 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        {selectedTerm.partOfSpeech} · {selectedTerm.romanized}
                      </p>
                      <p className="text-base font-semibold text-slate-900 mt-0.5">
                        {selectedTerm.term} — “{selectedTerm.meaning}”
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          `inspect-${selectedTerm.term}`,
                          selectedTerm.term,
                          0.82
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-md transition-colors shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Hear Term</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Language & Technique Note */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-900">
                  Language &amp; Technique Note
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                  {currentStep.grammarTip}
                </p>
              </div>

              {/* Step Footer Navigation */}
              <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCompleteAndNext}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>
                      {stepIndex < lesson.steps.length - 1
                        ? 'Complete Step & Continue'
                        : completedStepIds.includes(currentStep.id)
                          ? 'Step Completed'
                          : 'Complete Final Step'}
                    </span>
                    {stepIndex < lesson.steps.length - 1 && (
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Zone: Bilingual Mise en Place / Ingredient Deck */}
          <aside className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  Mise en Place
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  Yields {currentServings} servings
                </p>
              </div>

              <div
                role="group"
                aria-label="Scale recipe servings"
                className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-lg"
              >
                {([1, 2, 4] as const).map((mult) => (
                  <button
                    key={mult}
                    type="button"
                    onClick={() => setServingMultiplier(mult)}
                    className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-colors cursor-pointer ${
                      servingMultiplier === mult
                        ? 'bg-emerald-700 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {mult}x
                  </button>
                ))}
              </div>
            </div>

            <ul className="divide-y divide-slate-200 mt-2">
              {lesson.ingredients.map((ing) => {
                const isChecked = checkedIngredientIds.includes(ing.id);
                const isSpeaking = speakingId === ing.id;
                return (
                  <li
                    key={ing.id}
                    className="py-3.5 flex items-start justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => toggleIngredient(ing.id)}
                      className="flex items-start gap-3 text-left flex-1 cursor-pointer group"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-emerald-700 border-emerald-700 text-white'
                            : 'bg-white border-slate-300 group-hover:border-slate-400'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span className={isChecked ? 'opacity-55 line-through' : ''}>
                        <span className="block text-sm font-semibold text-slate-900">
                          {ing.native}
                        </span>
                        {scriptMode !== 'native-only' && (
                          <span className="block text-xs font-mono text-emerald-800 mt-0.5">
                            {ing.romanized}
                          </span>
                        )}
                        <span className="block text-xs text-slate-600 mt-0.5">
                          <span className="font-mono tabular-nums font-medium text-slate-800">
                            {formatScaledAmount(ing.amount, servingMultiplier)}{' '}
                            {ing.unit}
                          </span>{' '}
                          · {ing.english}
                        </span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSpeak(ing.id, ing.native, 0.85)}
                      aria-label={`Hear ${ing.native} in ${lesson.language}`}
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        isSpeaking
                          ? 'bg-emerald-700 border-emerald-700 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-500 tabular-nums">
              {
                lesson.ingredients.filter((i) =>
                  checkedIngredientIds.includes(i.id)
                ).length
              }{' '}
              of {lesson.ingredients.length} ingredients prepped
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
