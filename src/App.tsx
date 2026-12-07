import { useEffect, useState } from 'react';
import { AlphabetStudio } from './components/AlphabetStudio';
import { FlashcardsAndQuiz } from './components/FlashcardsAndQuiz';
import { HeroSection } from './components/HeroSection';
import { KitchenLab } from './components/KitchenLab';
import { PhrasebookSection } from './components/PhrasebookSection';
import { RecipeCatalog } from './components/RecipeCatalog';
import { NavSectionId, TopBar } from './components/TopBar';
import { RECIPE_LESSONS } from './data/lessons';
import { LanguageId, RecipeLesson } from './types/curriculum';
import { speakNativePhrase } from './utils/speech';

const STORAGE_KEY = 'larder_lingua_progress_v1';

interface SavedProgress {
  activeLessonId: LanguageId;
  masteredWordIds: string[];
  completedStepIds: string[];
  completedLessonIds: LanguageId[];
}

const DEFAULT_PROGRESS: SavedProgress = {
  activeLessonId: 'japanese',
  masteredWordIds: [],
  completedStepIds: [],
  completedLessonIds: [],
};

function loadProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      activeLessonId: parsed.activeLessonId ?? 'japanese',
      masteredWordIds: Array.isArray(parsed.masteredWordIds)
        ? parsed.masteredWordIds
        : [],
      completedStepIds: Array.isArray(parsed.completedStepIds)
        ? parsed.completedStepIds
        : [],
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());
  const [activeNav, setActiveNav] = useState<NavSectionId>('catalog');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const activeLesson =
    RECIPE_LESSONS.find((l) => l.id === progress.activeLessonId) ||
    RECIPE_LESSONS[0];

  const totalVocabCount = RECIPE_LESSONS.reduce(
    (sum, lesson) => sum + lesson.vocab.length,
    0
  );

  const scrollToSection = (sectionId: NavSectionId) => {
    setActiveNav(sectionId);
    const domId = sectionId === 'kitchen' ? 'kitchen-lab' : sectionId;
    const el = document.getElementById(domId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectLesson = (id: LanguageId) => {
    setProgress((prev) => ({ ...prev, activeLessonId: id }));
    scrollToSection('kitchen');
  };

  const handleLearnAlphabet = (id: LanguageId) => {
    setProgress((prev) => ({ ...prev, activeLessonId: id }));
    scrollToSection('alphabets');
  };

  const handleToggleStepComplete = (stepId: string) => {
    setProgress((prev) => {
      const exists = prev.completedStepIds.includes(stepId);
      return {
        ...prev,
        completedStepIds: exists
          ? prev.completedStepIds.filter((id) => id !== stepId)
          : [...prev.completedStepIds, stepId],
      };
    });
  };

  const handleToggleLessonCooked = (lessonId: LanguageId) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const handleSetWordMastered = (wordId: string, mastered: boolean) => {
    setProgress((prev) => {
      const without = prev.masteredWordIds.filter((id) => id !== wordId);
      return {
        ...prev,
        masteredWordIds: mastered ? [...without, wordId] : without,
      };
    });
  };

  const handleSpeakDish = (lesson: RecipeLesson) => {
    speakNativePhrase({
      text: lesson.nativeDishName,
      lang: lesson.languageCode,
      rate: 0.88,
    });
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopBar
        activeSection={activeNav}
        onNavigate={scrollToSection}
        onStartCooking={() => scrollToSection('kitchen')}
      />

      <main className="flex-1">
        <HeroSection
          featuredLesson={activeLesson}
          totalLanguages={RECIPE_LESSONS.length}
          totalVocabCount={totalVocabCount}
          masteredVocabCount={progress.masteredWordIds.length}
          completedLessonsCount={progress.completedLessonIds.length}
          onOpenKitchenLab={() => scrollToSection('kitchen')}
          onBrowseCatalog={() => scrollToSection('catalog')}
          onSpeakDish={handleSpeakDish}
        />

        <RecipeCatalog
          lessons={RECIPE_LESSONS}
          activeLessonId={activeLesson.id}
          masteredWordIds={progress.masteredWordIds}
          completedLessonIds={progress.completedLessonIds}
          onSelectLesson={handleSelectLesson}
          onLearnAlphabet={handleLearnAlphabet}
          onSpeakDish={handleSpeakDish}
        />

        <AlphabetStudio
          lessons={RECIPE_LESSONS}
          activeLesson={activeLesson}
          onSelectLesson={(id) =>
            setProgress((prev) => ({ ...prev, activeLessonId: id }))
          }
        />

        <KitchenLab
          lessons={RECIPE_LESSONS}
          lesson={activeLesson}
          completedStepIds={progress.completedStepIds}
          completedLessonIds={progress.completedLessonIds}
          onSelectLesson={(id) =>
            setProgress((prev) => ({ ...prev, activeLessonId: id }))
          }
          onToggleStepComplete={handleToggleStepComplete}
          onToggleLessonCooked={handleToggleLessonCooked}
        />

        <FlashcardsAndQuiz
          lesson={activeLesson}
          masteredWordIds={progress.masteredWordIds}
          onSetWordMastered={handleSetWordMastered}
        />

        <PhrasebookSection
          lessons={RECIPE_LESSONS}
          activeLessonId={activeLesson.id}
        />
      </main>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Larder &amp; Lingua — {RECIPE_LESSONS.length} world languages,
            writing systems, and authentic regional dishes.
          </p>
          <button
            type="button"
            onClick={handleResetProgress}
            className="text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
          >
            Reset saved study progress
          </button>
        </div>
      </footer>
    </div>
  );
}
