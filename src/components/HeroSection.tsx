import { ArrowRight, Volume2 } from 'lucide-react';
import { RecipeLesson } from '../types/curriculum';
import { DishImage } from './DishImage';

interface HeroSectionProps {
  featuredLesson: RecipeLesson;
  totalLanguages: number;
  totalVocabCount: number;
  masteredVocabCount: number;
  completedLessonsCount: number;
  onOpenKitchenLab: () => void;
  onBrowseCatalog: () => void;
  onSpeakDish: (lesson: RecipeLesson) => void;
}

export function HeroSection({
  featuredLesson,
  totalLanguages,
  totalVocabCount,
  masteredVocabCount,
  completedLessonsCount,
  onOpenKitchenLab,
  onBrowseCatalog,
  onSpeakDish,
}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm text-slate-600 mb-4">
                <span>Featured Lesson</span>
                <span aria-hidden="true" className="mx-2 text-slate-400">
                  ·
                </span>
                <span>{featuredLesson.language}</span>
                <span aria-hidden="true" className="mx-2 text-slate-400">
                  ·
                </span>
                <span>{featuredLesson.region}</span>
                <span aria-hidden="true" className="mx-2 text-slate-400">
                  ·
                </span>
                <span className="tabular-nums">{featuredLesson.prepMinutes} min</span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.12] max-w-2xl">
                Learn a language by cooking its table.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Each lesson pairs an authentic regional recipe with interactive
                native cooking steps, tap-to-translate kitchen verbs, live timers,
                and contextual flashcards.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenKitchenLab}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <span>Open {featuredLesson.language} Kitchen Lab</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onBrowseCatalog}
                className="inline-flex items-center px-4 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Browse All Dishes
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-72 sm:h-80 lg:h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <DishImage
                src={featuredLesson.imagePath}
                alt={`${featuredLesson.dishName} — ${featuredLesson.language} cooking lesson`}
                dishName={featuredLesson.dishName}
                nativeDishName={featuredLesson.nativeDishName}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-emerald-200">
                    {featuredLesson.language} · {featuredLesson.level}
                  </p>
                  <p className="font-display text-2xl font-semibold text-white mt-1">
                    {featuredLesson.dishName}
                  </p>
                  <p className="text-sm text-slate-200 mt-0.5">
                    {featuredLesson.nativeDishName} · {featuredLesson.romanizedDishName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSpeakDish(featuredLesson)}
                  aria-label={`Listen to ${featuredLesson.nativeDishName} in ${featuredLesson.language}`}
                  className="w-10 h-10 rounded-lg bg-white/95 hover:bg-white text-slate-900 flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Volume2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-slate-500">World Languages</p>
            <p className="font-display text-2xl font-semibold text-slate-900 tabular-nums mt-1">
              {totalLanguages} Languages
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Regional Recipes</p>
            <p className="font-display text-2xl font-semibold text-slate-900 tabular-nums mt-1">
              {completedLessonsCount} / {totalLanguages} Cooked
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Culinary Vocabulary</p>
            <p className="font-display text-2xl font-semibold text-slate-900 tabular-nums mt-1">
              {masteredVocabCount} / {totalVocabCount} Mastered
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Active Audio</p>
            <p className="font-display text-2xl font-semibold text-slate-900 mt-1">
              Native Speech
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
