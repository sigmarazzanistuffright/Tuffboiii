import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Check, RotateCw, Volume2 } from 'lucide-react';
import { SCRIPT_GUIDES } from '../data/alphabets';
import {
  AlphabetCharacter,
  CharacterCategory,
  LanguageId,
  RecipeLesson,
} from '../types/curriculum';
import { speakNativePhrase } from '../utils/speech';

interface AlphabetStudioProps {
  lessons: RecipeLesson[];
  activeLesson: RecipeLesson;
  onSelectLesson: (id: LanguageId) => void;
}

const CATEGORY_TABS: Array<{ id: 'all' | CharacterCategory; label: string }> = [
  { id: 'all', label: 'All Characters' },
  { id: 'vowel', label: 'Vowels & Tones' },
  { id: 'consonant', label: 'Consonants' },
  { id: 'special', label: 'Special & Diacritics' },
];

export function AlphabetStudio({
  lessons,
  activeLesson,
  onSelectLesson,
}: AlphabetStudioProps) {
  const guide = SCRIPT_GUIDES[activeLesson.id];

  const [categoryFilter, setCategoryFilter] = useState<
    'all' | CharacterCategory
  >('all');
  const [selectedCharId, setSelectedCharId] = useState<string>(
    guide.characters[0]?.id ?? ''
  );
  const [mode, setMode] = useState<'explore' | 'drill'>('explore');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Script drill state
  const [drillIndex, setDrillIndex] = useState(0);
  const [drillChoice, setDrillChoice] = useState<number | null>(null);
  const [drillScore, setDrillScore] = useState(0);

  useEffect(() => {
    setCategoryFilter('all');
    setSelectedCharId(guide.characters[0]?.id ?? '');
    setDrillIndex(0);
    setDrillChoice(null);
    setDrillScore(0);
  }, [activeLesson.id, guide.characters]);

  const visibleCharacters = useMemo(() => {
    if (categoryFilter === 'all') return guide.characters;
    return guide.characters.filter((c) => c.category === categoryFilter);
  }, [guide.characters, categoryFilter]);

  const selectedCharacter: AlphabetCharacter =
    guide.characters.find((c) => c.id === selectedCharId) ||
    visibleCharacters[0] ||
    guide.characters[0];

  const drillQuestions = useMemo(() => {
    const pool = guide.characters;
    return pool.slice(0, Math.min(6, pool.length)).map((target, idx) => {
      const distractors = pool
        .filter((item) => item.id !== target.id)
        .slice(0, 3);
      const options = [target, ...distractors].sort((a, b) =>
        a.romanization.localeCompare(b.romanization)
      );
      // Deterministic rotation so correct option isn't always first
      const rotated =
        options.length > 1
          ? [
              ...options.slice(idx % options.length),
              ...options.slice(0, idx % options.length),
            ]
          : options;
      return {
        target,
        options: rotated,
        correctIndex: rotated.findIndex((o) => o.id === target.id),
      };
    });
  }, [guide.characters]);

  const currentDrill = drillQuestions[drillIndex] || drillQuestions[0];

  const handleSpeakCharacter = (char: AlphabetCharacter) => {
    // Speak the clean example word so speech engines pronounce naturally
    const spokenToken = char.exampleWord.split('(')[0].split('/')[0].trim();
    speakNativePhrase({
      text: spokenToken,
      lang: activeLesson.languageCode,
      rate: 0.8,
      onStart: () => setSpeakingId(char.id),
      onEnd: () => setSpeakingId((curr) => (curr === char.id ? null : curr)),
    });
  };

  return (
    <section
      id="alphabets"
      className="border-t border-slate-200 bg-slate-50 py-14"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-emerald-700 mb-2">
              02. Alphabet &amp; Script Studio
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900">
              {activeLesson.language}: {guide.systemName}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              <span>{guide.totalCharactersNote}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span>
                {guide.direction === 'rtl'
                  ? 'Written Right-to-Left'
                  : 'Written Left-to-Right'}
              </span>
            </p>
          </div>

          <div
            role="group"
            aria-label="Alphabet study mode"
            className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setMode('explore')}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                mode === 'explore'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Explore Characters
            </button>
            <button
              type="button"
              onClick={() => setMode('drill')}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                mode === 'drill'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Script Sound Drill
            </button>
          </div>
        </div>

        {/* Language Selector Strip (all 18 languages) */}
        <div
          role="tablist"
          aria-label="Select alphabet language"
          className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-6"
        >
          {lessons.map((item) => {
            const active = item.id === activeLesson.id;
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
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {item.language}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-slate-700 leading-relaxed max-w-3xl mb-6">
          {guide.overview}
        </p>

        {mode === 'explore' ? (
          <div>
            <div
              role="group"
              aria-label="Filter character types"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg mb-6"
            >
              {CATEGORY_TABS.map((tab) => {
                const count =
                  tab.id === 'all'
                    ? guide.characters.length
                    : guide.characters.filter((c) => c.category === tab.id)
                        .length;
                if (tab.id !== 'all' && count === 0) return null;
                const active = categoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Character Tile Grid */}
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {visibleCharacters.map((char) => {
                  const isSelected = char.id === selectedCharacter.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => {
                        setSelectedCharId(char.id);
                        handleSpeakCharacter(char);
                      }}
                      className={`p-4 rounded-xl border text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between min-h-[112px] ${
                        isSelected
                          ? 'bg-white border-emerald-700 ring-1 ring-emerald-700/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          dir={guide.direction}
                          className="font-display text-2xl sm:text-3xl font-semibold text-slate-900"
                        >
                          {char.symbol}
                        </span>
                        {char.secondarySymbol && (
                          <span className="text-base text-slate-400 font-medium">
                            {char.secondarySymbol}
                          </span>
                        )}
                      </div>

                      <div className="mt-3">
                        <p className="text-xs font-mono font-medium text-emerald-800 truncate">
                          {char.romanization}
                        </p>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {char.name}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Character Inspector */}
              <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
                  <div>
                    <p className="text-xs font-medium text-slate-500 capitalize">
                      {selectedCharacter.category} · {selectedCharacter.name}
                    </p>
                    <div className="flex items-baseline gap-3 mt-2">
                      <span
                        dir={guide.direction}
                        className="font-display text-5xl font-semibold text-slate-900"
                      >
                        {selectedCharacter.symbol}
                      </span>
                      {selectedCharacter.secondarySymbol && (
                        <span className="font-display text-3xl text-slate-400">
                          / {selectedCharacter.secondarySymbol}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSpeakCharacter(selectedCharacter)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors shrink-0 cursor-pointer ${
                      speakingId === selectedCharacter.id
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hear Sound</span>
                  </button>
                </div>

                <div className="py-5 space-y-4">
                  <div>
                    <p className="text-xs text-slate-500">Sound Guide</p>
                    <p className="text-base font-semibold text-slate-900 mt-0.5">
                      /{selectedCharacter.romanization}/ —{' '}
                      {selectedCharacter.soundGuide}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Articulation &amp; Script Tip
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed mt-1">
                      {selectedCharacter.pronunciationTip}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <p className="text-xs text-slate-500">
                      Seen in {activeLesson.dishName}
                    </p>
                    <p
                      dir={guide.direction}
                      className="font-display text-xl font-semibold text-emerald-800 mt-1"
                    >
                      {selectedCharacter.exampleWord}
                    </p>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Meaning: {selectedCharacter.exampleMeaning}
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-3xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                Drill {drillIndex + 1} of {drillQuestions.length}
              </span>
              <span className="text-xs font-mono text-slate-700 tabular-nums">
                Score: {drillScore} / {drillQuestions.length}
              </span>
            </div>

            {currentDrill && (
              <div className="mt-6">
                <p className="text-xs font-medium text-emerald-700">
                  Identify the matching sound for this {activeLesson.language}{' '}
                  character
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <span
                    dir={guide.direction}
                    className="font-display text-5xl font-semibold text-slate-900"
                  >
                    {currentDrill.target.symbol}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleSpeakCharacter(currentDrill.target)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Play Audio Cue</span>
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentDrill.options.map((opt, idx) => {
                    const answered = drillChoice !== null;
                    const chosen = drillChoice === idx;
                    const isRight = idx === currentDrill.correctIndex;

                    let stateStyle =
                      'bg-slate-50 border-slate-200 text-slate-900 hover:bg-slate-100';
                    if (answered) {
                      if (isRight) {
                        stateStyle =
                          'bg-emerald-50 border-emerald-700 text-emerald-950';
                      } else if (chosen) {
                        stateStyle = 'bg-rose-50 border-rose-600 text-rose-950';
                      } else {
                        stateStyle =
                          'bg-slate-50 border-slate-200 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          if (drillChoice !== null) return;
                          setDrillChoice(idx);
                          if (idx === currentDrill.correctIndex) {
                            setDrillScore((s) => s + 1);
                          }
                        }}
                        className={`p-4 rounded-lg border text-left transition-colors cursor-pointer disabled:cursor-default flex items-center justify-between gap-2 ${stateStyle}`}
                      >
                        <div>
                          <p className="text-sm font-mono font-semibold">
                            /{opt.romanization}/
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {opt.soundGuide}
                          </p>
                        </div>

                        {answered && isRight && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 shrink-0">
                            <Check className="w-4 h-4" aria-hidden="true" />
                            Correct
                          </span>
                        )}
                        {answered && chosen && !isRight && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                            <AlertCircle className="w-4 h-4" aria-hidden="true" />
                            Incorrect
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {drillChoice !== null && (
                  <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold">
                        {currentDrill.target.name}:
                      </span>{' '}
                      {currentDrill.target.pronunciationTip} (Example:{' '}
                      <span className="font-medium">
                        {currentDrill.target.exampleWord}
                      </span>{' '}
                      — {currentDrill.target.exampleMeaning})
                    </p>

                    {drillIndex < drillQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setDrillIndex((i) => i + 1);
                          setDrillChoice(null);
                        }}
                        className="px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shrink-0 cursor-pointer"
                      >
                        Next Character
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setDrillIndex(0);
                          setDrillChoice(null);
                          setDrillScore(0);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shrink-0 cursor-pointer"
                      >
                        <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Restart Drill</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
