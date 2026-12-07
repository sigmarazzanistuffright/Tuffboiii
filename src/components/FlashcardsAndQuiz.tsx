import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Volume2,
} from 'lucide-react';
import { RecipeLesson } from '../types/curriculum';
import { speakNativePhrase } from '../utils/speech';

interface FlashcardsAndQuizProps {
  lesson: RecipeLesson;
  masteredWordIds: string[];
  onSetWordMastered: (wordId: string, mastered: boolean) => void;
}

export function FlashcardsAndQuiz({
  lesson,
  masteredWordIds,
  onSetWordMastered,
}: FlashcardsAndQuizProps) {
  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  useEffect(() => {
    setCardIndex(0);
    setIsFlipped(false);
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizDone(false);
  }, [lesson.id]);

  const currentCard = lesson.vocab[cardIndex] || lesson.vocab[0];
  const isCurrentMastered = masteredWordIds.includes(currentCard.id);
  const masteredInDeck = lesson.vocab.filter((v) =>
    masteredWordIds.includes(v.id)
  ).length;

  const currentQuestion = lesson.quiz[quizIndex] || lesson.quiz[0];

  const handleSpeak = (text: string) => {
    speakNativePhrase({
      text,
      lang: lesson.languageCode,
      rate: 0.85,
    });
  };

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex < lesson.quiz.length - 1) {
      setQuizIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizDone(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizDone(false);
  };

  return (
    <section id="flashcards" className="max-w-6xl mx-auto px-6 py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-medium text-emerald-700 mb-2">
            04. Active Vocabulary &amp; Recall
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900">
            {lesson.language} Kitchen Deck
          </h2>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">
            {masteredInDeck} of {lesson.vocab.length} words mastered from{' '}
            {lesson.dishName}
          </p>
        </div>

        <div
          role="group"
          aria-label="Practice mode"
          className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-lg self-start md:self-auto"
        >
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              mode === 'flashcards'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Flashcards
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              mode === 'quiz'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Recall Quiz ({lesson.quiz.length})
          </button>
        </div>
      </div>

      {mode === 'flashcards' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Flashcard */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  Card {cardIndex + 1} / {lesson.vocab.length}
                </span>
                <span className="text-xs font-medium text-slate-600">
                  {isCurrentMastered ? 'Mastered' : 'In Review'}
                </span>
              </div>

              <div
                onClick={() => setIsFlipped((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsFlipped((prev) => !prev);
                  }
                }}
                aria-label="Flip flashcard to view translation and example"
                className="min-h-[240px] py-8 flex flex-col items-center justify-center text-center cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-emerald-700 rounded-lg"
              >
                {!isFlipped ? (
                  <>
                    <p className="text-xs text-slate-500 mb-3">
                      {currentCard.partOfSpeech}
                    </p>
                    <p
                      dir={
                        lesson.id === 'arabic' ||
                        lesson.id === 'hebrew' ||
                        lesson.id === 'persian'
                          ? 'rtl'
                          : 'ltr'
                      }
                      className="font-display text-4xl sm:text-5xl font-semibold text-slate-900"
                    >
                      {currentCard.native}
                    </p>
                    <p className="mt-3 text-base font-mono text-emerald-800">
                      {currentCard.romanized}
                    </p>
                    <p className="mt-6 text-xs text-slate-400">
                      Click card to reveal meaning &amp; sentence
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-xs text-emerald-700 font-medium mb-2">
                      {currentCard.native} · {currentCard.romanized}
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-semibold text-slate-900">
                      {currentCard.english}
                    </p>
                    <div className="mt-6 pt-5 border-t border-slate-100 max-w-md">
                      <p
                        dir={
                          lesson.id === 'arabic' ||
                          lesson.id === 'hebrew' ||
                          lesson.id === 'persian'
                            ? 'rtl'
                            : 'ltr'
                        }
                        className="text-base font-medium text-slate-900"
                      >
                        {currentCard.exampleNative}
                      </p>
                      <p className="text-sm text-slate-600 mt-1">
                        {currentCard.exampleEnglish}
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsFlipped(false);
                      setCardIndex((prev) =>
                        prev === 0 ? lesson.vocab.length - 1 : prev - 1
                      );
                    }}
                    aria-label="Previous flashcard"
                    className="w-10 h-10 rounded-lg border border-slate-200 hover:border-slate-300 bg-white text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSpeak(currentCard.native)}
                    className="inline-flex items-center gap-1.5 px-3.5 h-10 text-xs font-medium rounded-lg border border-slate-200 hover:border-slate-300 bg-white text-slate-800 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Listen</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsFlipped((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3.5 h-10 text-xs font-medium rounded-lg border border-slate-200 hover:border-slate-300 bg-white text-slate-800 transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Flip</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsFlipped(false);
                      setCardIndex((prev) =>
                        prev === lesson.vocab.length - 1 ? 0 : prev + 1
                      );
                    }}
                    aria-label="Next flashcard"
                    className="w-10 h-10 rounded-lg border border-slate-200 hover:border-slate-300 bg-white text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSetWordMastered(currentCard.id, false);
                      setIsFlipped(false);
                      setCardIndex((prev) =>
                        prev === lesson.vocab.length - 1 ? 0 : prev + 1
                      );
                    }}
                    className="px-3.5 h-10 text-xs font-medium rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
                  >
                    Still Learning
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onSetWordMastered(currentCard.id, !isCurrentMastered);
                      if (!isCurrentMastered) {
                        setIsFlipped(false);
                        setCardIndex((prev) =>
                          prev === lesson.vocab.length - 1 ? 0 : prev + 1
                        );
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 h-10 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      isCurrentMastered
                        ? 'bg-slate-900 text-white hover:bg-slate-800'
                        : 'bg-emerald-700 text-white hover:bg-emerald-800'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isCurrentMastered ? 'Mastered' : 'Got It'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Vocabulary Index List */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-slate-900 pb-3 border-b border-slate-100">
              Deck Index ({lesson.vocab.length} Terms)
            </h3>

            <ul className="divide-y divide-slate-100 mt-1">
              {lesson.vocab.map((word, idx) => {
                const active = idx === cardIndex;
                const mastered = masteredWordIds.includes(word.id);
                return (
                  <li key={word.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setCardIndex(idx);
                        setIsFlipped(false);
                      }}
                      className={`w-full py-3 px-2.5 flex items-center justify-between gap-3 text-left rounded-lg transition-colors cursor-pointer ${
                        active ? 'bg-slate-100' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {word.native}{' '}
                          <span className="font-normal text-xs font-mono text-slate-500">
                            ({word.romanized})
                          </span>
                        </p>
                        <p className="text-xs text-slate-600 truncate">
                          {word.english}
                        </p>
                      </div>
                      <span
                        className={`text-xs shrink-0 ${
                          mastered
                            ? 'text-emerald-700 font-medium inline-flex items-center gap-1'
                            : 'text-slate-400'
                        }`}
                      >
                        {mastered && (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        {mastered ? 'Mastered' : 'Review'}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-3xl">
          {quizDone ? (
            <div className="py-6">
              <p className="text-xs font-medium text-emerald-700">
                Quiz Complete
              </p>
              <h3 className="font-display text-3xl font-semibold text-slate-900 mt-1 tabular-nums">
                You scored {quizScore} out of {lesson.quiz.length}
              </h3>
              <p className="text-sm text-slate-600 mt-2">
                {quizScore === lesson.quiz.length
                  ? `You have a strong grasp of the ${lesson.language} cooking terms for ${lesson.dishName}.`
                  : `Review the flashcards above or replay the cooking steps in the Kitchen Lab, then try again.`}
              </p>
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
              >
                Retake Quiz
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  Question {quizIndex + 1} of {lesson.quiz.length}
                </span>
                <span className="text-xs font-mono text-slate-700 tabular-nums">
                  Score: {quizScore}
                </span>
              </div>

              {currentQuestion.nativeCue && (
                <p className="text-sm font-medium text-emerald-800 mt-5">
                  {currentQuestion.nativeCue}
                </p>
              )}

              <h3 className="font-display text-2xl font-semibold text-slate-900 mt-2">
                {currentQuestion.prompt}
              </h3>

              <div className="mt-6 space-y-2.5">
                {currentQuestion.options.map((option, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isChosen = selectedOption === idx;
                  const isCorrectOption = idx === currentQuestion.correctIndex;

                  let stateClasses =
                    'bg-slate-50 border-slate-200 text-slate-900 hover:bg-slate-100';
                  if (isAnswered) {
                    if (isCorrectOption) {
                      stateClasses =
                        'bg-emerald-50 border-emerald-700 text-emerald-950';
                    } else if (isChosen) {
                      stateClasses = 'bg-rose-50 border-rose-600 text-rose-950';
                    } else {
                      stateClasses =
                        'bg-slate-50 border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full px-4 py-3.5 text-left text-sm font-medium rounded-lg border flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer disabled:cursor-default ${stateClasses}`}
                    >
                      <span>{option}</span>
                      {isAnswered && isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 shrink-0">
                          <Check className="w-4 h-4" aria-hidden="true" />
                          Correct
                        </span>
                      )}
                      {isAnswered && isChosen && !isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                          <AlertCircle className="w-4 h-4" aria-hidden="true" />
                          Incorrect
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors shrink-0 cursor-pointer"
                  >
                    {quizIndex < lesson.quiz.length - 1
                      ? 'Next Question'
                      : 'View Results'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
