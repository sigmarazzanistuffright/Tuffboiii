export type LanguageId =
  | 'japanese'
  | 'french'
  | 'italian'
  | 'spanish'
  | 'korean'
  | 'arabic'
  | 'greek'
  | 'russian'
  | 'hindi'
  | 'thai'
  | 'mandarin'
  | 'german'
  | 'portuguese'
  | 'turkish'
  | 'vietnamese'
  | 'hebrew'
  | 'persian'
  | 'swedish';

export type DifficultyLevel = 'Beginner' | 'Intermediate';

export type ScriptDisplayMode = 'native-romanized' | 'native-only' | 'bilingual';

export type CharacterCategory = 'vowel' | 'consonant' | 'special';

export interface AlphabetCharacter {
  id: string;
  symbol: string;
  secondarySymbol?: string;
  name: string;
  romanization: string;
  soundGuide: string;
  category: CharacterCategory;
  exampleWord: string;
  exampleMeaning: string;
  pronunciationTip: string;
}

export interface ScriptGuide {
  languageId: LanguageId;
  systemName: string;
  direction: 'ltr' | 'rtl';
  totalCharactersNote: string;
  overview: string;
  characters: AlphabetCharacter[];
}

export interface IngredientItem {
  id: string;
  native: string;
  romanized: string;
  english: string;
  amount: number;
  unit: string;
}

export interface HighlightedTerm {
  term: string;
  romanized: string;
  meaning: string;
  partOfSpeech: string;
}

export interface CookingStep {
  id: string;
  title: string;
  timerSeconds: number;
  nativeInstruction: string;
  romanizedInstruction: string;
  englishInstruction: string;
  grammarTip: string;
  highlightedTerms: HighlightedTerm[];
}

export interface VocabCard {
  id: string;
  native: string;
  romanized: string;
  english: string;
  partOfSpeech: string;
  exampleNative: string;
  exampleEnglish: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  nativeCue?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PhraseItem {
  id: string;
  native: string;
  romanized: string;
  english: string;
  context: string;
}

export interface RecipeLesson {
  id: LanguageId;
  language: string;
  nativeLanguageName: string;
  languageCode: string;
  region: string;
  level: DifficultyLevel;
  prepMinutes: number;
  servingsBase: number;
  imagePath: string;
  dishName: string;
  nativeDishName: string;
  romanizedDishName: string;
  summary: string;
  grammarFocus: string;
  ingredients: IngredientItem[];
  steps: CookingStep[];
  vocab: VocabCard[];
  quiz: QuizQuestion[];
  phrasebook: PhraseItem[];
}
