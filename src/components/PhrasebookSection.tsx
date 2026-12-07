import { useState } from 'react';
import { Search, Volume2 } from 'lucide-react';
import { LanguageId, RecipeLesson } from '../types/curriculum';
import { speakNativePhrase } from '../utils/speech';

interface PhrasebookSectionProps {
  lessons: RecipeLesson[];
  activeLessonId: LanguageId;
}

export function PhrasebookSection({
  lessons,
  activeLessonId,
}: PhrasebookSectionProps) {
  const [selectedLang, setSelectedLang] = useState<'all' | LanguageId>(
    activeLessonId
  );
  const [query, setQuery] = useState('');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const visibleEntries = lessons.flatMap((lesson) => {
    if (selectedLang !== 'all' && lesson.id !== selectedLang) return [];
    return lesson.phrasebook
      .filter((phrase) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return (
          phrase.native.toLowerCase().includes(q) ||
          phrase.romanized.toLowerCase().includes(q) ||
          phrase.english.toLowerCase().includes(q) ||
          lesson.language.toLowerCase().includes(q)
        );
      })
      .map((phrase) => ({
        ...phrase,
        language: lesson.language,
        languageCode: lesson.languageCode,
        isRtl:
          lesson.id === 'arabic' ||
          lesson.id === 'hebrew' ||
          lesson.id === 'persian',
      }));
  });

  return (
    <section
      id="phrasebook"
      className="border-t border-slate-200 bg-white py-14"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-emerald-700 mb-2">
              05. Table &amp; Market Phrasebook
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900">
              Speak naturally at the table
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search phrases or meanings..."
              aria-label="Search culinary phrases"
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
            />
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter phrasebook by language"
          className="flex items-center gap-1.5 p-1.5 bg-slate-100 border border-slate-200 rounded-lg mb-8 overflow-x-auto"
        >
          <button
            type="button"
            onClick={() => setSelectedLang('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedLang === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Languages
          </button>
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => setSelectedLang(lesson.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedLang === lesson.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lesson.language}
            </button>
          ))}
        </div>

        {visibleEntries.length === 0 ? (
          <div className="p-8 bg-slate-50 border border-slate-200 rounded-xl text-center">
            <p className="text-sm text-slate-600">
              No phrases matched “{query}”. Clear your search or switch language.
            </p>
          </div>
        ) : (
          <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200">
            {visibleEntries.map((entry) => {
              const isSpeaking = speakingId === entry.id;
              return (
                <div
                  key={entry.id}
                  className="p-5 sm:px-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">
                      {entry.language} · {entry.context}
                    </p>
                    <p
                      dir={entry.isRtl ? 'rtl' : 'ltr'}
                      className="font-display text-xl font-semibold text-slate-900 mt-1"
                    >
                      {entry.native}
                    </p>
                    <p className="text-xs font-mono text-emerald-800 mt-0.5">
                      {entry.romanized}
                    </p>
                    <p className="text-sm text-slate-700 mt-1.5">
                      {entry.english}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      speakNativePhrase({
                        text: entry.native,
                        lang: entry.languageCode,
                        rate: 0.88,
                        onStart: () => setSpeakingId(entry.id),
                        onEnd: () =>
                          setSpeakingId((curr) =>
                            curr === entry.id ? null : curr
                          ),
                      })
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border shrink-0 self-start sm:self-center transition-colors cursor-pointer ${
                      isSpeaking
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isSpeaking ? 'Speaking' : 'Hear Phrase'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
