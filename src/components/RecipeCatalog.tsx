import { useState } from 'react';
import { Check, Search, Volume2 } from 'lucide-react';
import { DifficultyLevel, LanguageId, RecipeLesson } from '../types/curriculum';
import { DishImage } from './DishImage';

interface RecipeCatalogProps {
  lessons: RecipeLesson[];
  activeLessonId: LanguageId;
  masteredWordIds: string[];
  completedLessonIds: LanguageId[];
  onSelectLesson: (id: LanguageId) => void;
  onLearnAlphabet: (id: LanguageId) => void;
  onSpeakDish: (lesson: RecipeLesson) => void;
}

const LEVEL_FILTERS: Array<'All' | DifficultyLevel> = [
  'All',
  'Beginner',
  'Intermediate',
];

export function RecipeCatalog({
  lessons,
  activeLessonId,
  masteredWordIds,
  completedLessonIds,
  onSelectLesson,
  onLearnAlphabet,
  onSpeakDish,
}: RecipeCatalogProps) {
  const [languageFilter, setLanguageFilter] = useState<'all' | LanguageId>('all');
  const [levelFilter, setLevelFilter] = useState<'All' | DifficultyLevel>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLessons = lessons.filter((lesson) => {
    const matchesLang =
      languageFilter === 'all' || lesson.id === languageFilter;
    const matchesLevel =
      levelFilter === 'All' || lesson.level === levelFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lesson.language.toLowerCase().includes(q) ||
      lesson.dishName.toLowerCase().includes(q) ||
      lesson.region.toLowerCase().includes(q) ||
      lesson.nativeDishName.toLowerCase().includes(q);
    return matchesLang && matchesLevel && matchesQuery;
  });

  return (
    <section id="catalog" className="max-w-6xl mx-auto px-6 py-14">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-medium text-emerald-700 mb-2">
            01. Language &amp; Recipe Curriculum
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900">
            Choose a dish to study ({lessons.length} Languages)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-60">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search language or dish..."
              aria-label="Search languages or dishes"
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by difficulty"
            className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-lg"
          >
            {LEVEL_FILTERS.map((level) => {
              const active = levelFilter === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setLevelFilter(level)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {level === 'All' ? 'All Levels' : level}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter by language"
        className="flex items-center gap-1.5 p-1.5 bg-slate-100 border border-slate-200 rounded-lg mb-8 overflow-x-auto"
      >
        <button
          type="button"
          onClick={() => setLanguageFilter('all')}
          className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
            languageFilter === 'all'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All ({lessons.length})
        </button>
        {lessons.map((lesson) => {
          const active = languageFilter === lesson.id;
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => setLanguageFilter(lesson.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lesson.language}
            </button>
          );
        })}
      </div>

      {filteredLessons.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="font-display text-xl font-semibold text-slate-900">
            No recipes match this filter combination
          </p>
          <p className="text-sm text-slate-600 mt-2">
            Reset your search or filters to view all {lessons.length} regional
            dishes.
          </p>
          <button
            type="button"
            onClick={() => {
              setLanguageFilter('all');
              setLevelFilter('All');
              setSearchQuery('');
            }}
            className="mt-5 px-4 py-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => {
            const isSelected = lesson.id === activeLessonId;
            const isCompleted = completedLessonIds.includes(lesson.id);
            const masteredCount = lesson.vocab.filter((v) =>
              masteredWordIds.includes(v.id)
            ).length;
            const masteryPct = Math.round(
              (masteredCount / lesson.vocab.length) * 100
            );

            return (
              <article
                key={lesson.id}
                className={`group bg-white rounded-xl border transition-colors duration-150 flex flex-col overflow-hidden ${
                  isSelected
                    ? 'border-emerald-700 ring-1 ring-emerald-700/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <DishImage
                    src={lesson.imagePath}
                    alt={`${lesson.dishName} (${lesson.language})`}
                    dishName={lesson.dishName}
                    nativeDishName={lesson.nativeDishName}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeakDish(lesson);
                    }}
                    aria-label={`Pronounce ${lesson.nativeDishName} in ${lesson.language}`}
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-lg bg-white/95 hover:bg-white text-slate-900 border border-slate-200 flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700"
                  >
                    <Volume2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-500">
                      <span>{lesson.language}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">
                        ·
                      </span>
                      <span>{lesson.level}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">
                        ·
                      </span>
                      <span className="tabular-nums">{lesson.prepMinutes} min</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">
                        ·
                      </span>
                      <span className="tabular-nums">{lesson.vocab.length} words</span>
                    </p>

                    <h3 className="font-display text-xl font-semibold text-slate-900 mt-2">
                      {lesson.dishName}
                    </h3>
                    <p className="text-sm font-medium text-emerald-800 mt-0.5">
                      {lesson.nativeDishName}
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed mt-3 line-clamp-3">
                      {lesson.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                      <span className="tabular-nums">
                        {masteredCount} / {lesson.vocab.length} words mastered
                      </span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Cooked
                        </span>
                      ) : (
                        <span className="text-slate-400 tabular-nums">
                          {masteryPct}%
                        </span>
                      )}
                    </div>

                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
                      <div
                        className="h-full bg-emerald-700 transition-all duration-200"
                        style={{ width: `${masteryPct}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onLearnAlphabet(lesson.id)}
                        className="py-2.5 px-3 text-xs font-medium rounded-lg border border-slate-200 text-slate-800 hover:bg-slate-50 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                      >
                        Study Alphabet
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectLesson(lesson.id)}
                        className={`py-2.5 px-3 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                          isSelected
                            ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {isSelected ? 'Active Lesson' : 'Cook Recipe'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
