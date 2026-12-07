export type NavSectionId =
  | 'catalog'
  | 'alphabets'
  | 'kitchen'
  | 'flashcards'
  | 'phrasebook';

interface TopBarProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
  onStartCooking: () => void;
}

const NAV_ITEMS: Array<{
  id: NavSectionId;
  label: string;
}> = [
  { id: 'catalog', label: 'Catalog' },
  { id: 'alphabets', label: 'Alphabets' },
  { id: 'kitchen', label: 'Kitchen Lab' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'phrasebook', label: 'Phrasebook' },
];

export function TopBar({
  activeSection,
  onNavigate,
  onStartCooking,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 rounded-sm"
        >
          Larder &amp; Lingua
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 ${
                  isActive
                    ? 'text-slate-900'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-0.5 bg-emerald-700 transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartCooking}
            className="px-4 py-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Start Cooking
          </button>
        </div>
      </div>
    </header>
  );
}
