import { RecipeLesson } from '../types/curriculum';
import { MORE_RECIPE_LESSONS } from './lessonsMore';
import { THIRD_WAVE_LESSONS } from './lessonsThirdWave';

export const RECIPE_LESSONS: RecipeLesson[] = [
  {
    id: 'japanese',
    language: 'Japanese',
    nativeLanguageName: '日本語',
    languageCode: 'ja-JP',
    region: 'Kyoto, Japan',
    level: 'Beginner',
    prepMinutes: 25,
    servingsBase: 2,
    imagePath: '/src/assets/images/recipe_japanese_ramen_1796647269902.jpg',
    dishName: 'Kyoto Shoyu Ramen',
    nativeDishName: '京都醤油ラーメン',
    romanizedDishName: 'Kyōto Shōyu Rāmen',
    summary:
      'Build an aromatic kelp-and-soy broth with charred scallions and a jammy soft-boiled egg while mastering kitchen verbs and polite particles.',
    grammarFocus: 'Te-form action chains (〜て) & kitchen counters',
    ingredients: [
      {
        id: 'jp-ing-1',
        native: '中華麺',
        romanized: 'chūkamen',
        english: 'Fresh ramen noodles',
        amount: 260,
        unit: 'g',
      },
      {
        id: 'jp-ing-2',
        native: '醤油',
        romanized: 'shōyu',
        english: 'Aged soy sauce',
        amount: 45,
        unit: 'ml',
      },
      {
        id: 'jp-ing-3',
        native: '長ねぎ',
        romanized: 'naganegi',
        english: 'Scallions (green onions)',
        amount: 2,
        unit: 'stalks',
      },
      {
        id: 'jp-ing-4',
        native: '卵',
        romanized: 'tamago',
        english: 'Large cold eggs',
        amount: 2,
        unit: 'whole',
      },
      {
        id: 'jp-ing-5',
        native: '昆布だし',
        romanized: 'konbu dashi',
        english: 'Kelp dashi stock',
        amount: 750,
        unit: 'ml',
      },
      {
        id: 'jp-ing-6',
        native: '焼き海苔',
        romanized: 'yaki nori',
        english: 'Toasted seaweed sheets',
        amount: 2,
        unit: 'sheets',
      },
    ],
    steps: [
      {
        id: 'jp-step-1',
        title: '01. Simmer the soft-boiled egg',
        timerSeconds: 390,
        nativeInstruction:
          'お湯を沸かして、冷たい卵を静かに入れて六分半ゆでます。',
        romanizedInstruction:
          'Oyu o wakashite, tsumetai tamago o shizuka ni irete roppun-han yudemasu.',
        englishInstruction:
          'Bring water to a boil, gently lower in the cold eggs, and simmer for six and a half minutes.',
        grammarTip:
          'Notice how wakashite (boil) and irete (put in) use the -te form to chain sequential kitchen actions before the final polite verb yudemasu.',
        highlightedTerms: [
          {
            term: '沸かして',
            romanized: 'wakashite',
            meaning: 'boil (and then)',
            partOfSpeech: 'Verb (-te form)',
          },
          {
            term: '卵',
            romanized: 'tamago',
            meaning: 'egg',
            partOfSpeech: 'Noun',
          },
          {
            term: '静かに',
            romanized: 'shizuka ni',
            meaning: 'gently / quietly',
            partOfSpeech: 'Adverb',
          },
          {
            term: 'ゆでます',
            romanized: 'yudemasu',
            meaning: 'boil / simmer',
            partOfSpeech: 'Verb (polite)',
          },
        ],
      },
      {
        id: 'jp-step-2',
        title: '02. Slice and char the scallions',
        timerSeconds: 180,
        nativeInstruction:
          '長ねぎを斜めに切って、ごま油で焼き色がつくまで焼きます。',
        romanizedInstruction:
          'Naganegi o naname ni kitte, goma-abura de yaki-iro ga tsuku made yakimasu.',
        englishInstruction:
          'Slice the scallions on a diagonal and sear them in sesame oil until charred and fragrant.',
        grammarTip:
          'The particle de (で) marks the cooking medium or tool: goma-abura de means "using sesame oil".',
        highlightedTerms: [
          {
            term: '長ねぎ',
            romanized: 'naganegi',
            meaning: 'scallion / leek',
            partOfSpeech: 'Noun',
          },
          {
            term: '切って',
            romanized: 'kitte',
            meaning: 'slice / cut',
            partOfSpeech: 'Verb (-te form)',
          },
          {
            term: '焼きます',
            romanized: 'yakimasu',
            meaning: 'sear / grill',
            partOfSpeech: 'Verb (polite)',
          },
        ],
      },
      {
        id: 'jp-step-3',
        title: '03. Warm the soy broth',
        timerSeconds: 240,
        nativeInstruction:
          '鍋に昆布だしと醤油を入れて、弱火でゆっくり温めます。',
        romanizedInstruction:
          'Nabe ni konbu dashi to shōyu o irete, yowabi de yukkuri atatamemasu.',
        englishInstruction:
          'Pour the kelp dashi and soy sauce into a pot and warm gently over low heat without boiling.',
        grammarTip:
          'Heat levels in Japanese recipes pair an adjective stem with hi/bi (fire): yowabi (low heat), chūbi (medium heat), tsuyobi (high heat).',
        highlightedTerms: [
          {
            term: '鍋',
            romanized: 'nabe',
            meaning: 'pot / saucepan',
            partOfSpeech: 'Noun',
          },
          {
            term: '弱火',
            romanized: 'yowabi',
            meaning: 'low heat',
            partOfSpeech: 'Noun',
          },
          {
            term: '温めます',
            romanized: 'atatamemasu',
            meaning: 'warm up',
            partOfSpeech: 'Verb (polite)',
          },
        ],
      },
      {
        id: 'jp-step-4',
        title: '04. Boil noodles and assemble',
        timerSeconds: 120,
        nativeInstruction:
          '麺を二分ゆでて湯切りし、熱いスープの丼に盛り付けます。',
        romanizedInstruction:
          'Men o nifun yudete yukiri shi, atsui sūpu no donburi ni moritsukemasu.',
        englishInstruction:
          'Boil the noodles for two minutes, drain thoroughly, and plate them into bowls of hot broth.',
        grammarTip:
          'Moritsukemasu is a compound verb combining moru (to pile/serve) and tsukeru (to arrange) — essential for Japanese plating.',
        highlightedTerms: [
          {
            term: '麺',
            romanized: 'men',
            meaning: 'noodles',
            partOfSpeech: 'Noun',
          },
          {
            term: '湯切り',
            romanized: 'yukiri',
            meaning: 'draining hot water',
            partOfSpeech: 'Noun / Action',
          },
          {
            term: '盛り付けます',
            romanized: 'moritsukemasu',
            meaning: 'plate / garnish',
            partOfSpeech: 'Verb (polite)',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'jp-v-1',
        native: '沸かす',
        romanized: 'wakasu',
        english: 'to boil (water)',
        partOfSpeech: 'Verb',
        exampleNative: 'お湯を沸かします。',
        exampleEnglish: 'I boil the hot water.',
      },
      {
        id: 'jp-v-2',
        native: '切る',
        romanized: 'kiru',
        english: 'to slice / cut',
        partOfSpeech: 'Verb',
        exampleNative: 'ねぎを細かく切ります。',
        exampleEnglish: 'Slice the scallions finely.',
      },
      {
        id: 'jp-v-3',
        native: '弱火',
        romanized: 'yowabi',
        english: 'low heat',
        partOfSpeech: 'Noun',
        exampleNative: '弱火で煮込みます。',
        exampleEnglish: 'Simmer over low heat.',
      },
      {
        id: 'jp-v-4',
        native: '醤油',
        romanized: 'shōyu',
        english: 'soy sauce',
        partOfSpeech: 'Noun',
        exampleNative: '醤油を大さじ二入れます。',
        exampleEnglish: 'Add two tablespoons of soy sauce.',
      },
      {
        id: 'jp-v-5',
        native: '鍋',
        romanized: 'nabe',
        english: 'cooking pot',
        partOfSpeech: 'Noun',
        exampleNative: '鍋にだしを入れます。',
        exampleEnglish: 'Pour the stock into the pot.',
      },
      {
        id: 'jp-v-6',
        native: '盛り付ける',
        romanized: 'moritsukeru',
        english: 'to plate artfully',
        partOfSpeech: 'Verb',
        exampleNative: 'きれいに盛り付けましょう。',
        exampleEnglish: 'Let us plate it neatly.',
      },
      {
        id: 'jp-v-7',
        native: '温める',
        romanized: 'atatameru',
        english: 'to warm gently',
        partOfSpeech: 'Verb',
        exampleNative: 'スープを温めます。',
        exampleEnglish: 'Warm the soup.',
      },
      {
        id: 'jp-v-8',
        native: '丼',
        romanized: 'donburi',
        english: 'deep ceramic bowl',
        partOfSpeech: 'Noun',
        exampleNative: '丼を先に温めます。',
        exampleEnglish: 'Warm the bowls beforehand.',
      },
    ],
    quiz: [
      {
        id: 'jp-q-1',
        prompt: 'Which term instructs you to cook over a gentle, low flame?',
        nativeCue: '火加減 (heat level)',
        options: ['弱火 (yowabi)', '強火 (tsuyobi)', '焼き色 (yaki-iro)', '湯切り (yukiri)'],
        correctIndex: 0,
        explanation:
          'Yowabi combines yowai (weak/gentle) with hi/bi (flame) to mean low heat.',
      },
      {
        id: 'jp-q-2',
        prompt: 'In "Oyu o wakashite...", what does wakashite mean?',
        nativeCue: 'お湯を沸かして',
        options: [
          'Slice the scallions',
          'Boil water and then...',
          'Drain the noodles',
          'Warm the bowl',
        ],
        correctIndex: 1,
        explanation:
          'Wakashite is the -te form of wakasu (to boil water), linking to the next cooking step.',
      },
      {
        id: 'jp-q-3',
        prompt: 'How do you say "to plate / arrange food neatly" in Japanese?',
        options: ['ゆでる (yuderu)', '切る (kiru)', '盛り付ける (moritsukeru)', '温める (atatameru)'],
        correctIndex: 2,
        explanation:
          'Moritsukeru means to dish up and arrange food aesthetically in a bowl or plate.',
      },
      {
        id: 'jp-q-4',
        prompt: 'What is a donburi (丼)?',
        options: [
          'A bamboo steamer',
          'A deep rice or noodle bowl',
          'Toasted seaweed',
          'Sesame oil',
        ],
        correctIndex: 1,
        explanation:
          'Donburi refers both to the deep ceramic bowl used for ramen/rice dishes and rice-bowl meals.',
      },
    ],
    phrasebook: [
      {
        id: 'jp-p-1',
        native: 'いただきます',
        romanized: 'Itadakimasu',
        english: 'I humbly receive this meal',
        context: 'Spoken with hands together right before eating.',
      },
      {
        id: 'jp-p-2',
        native: 'とても美味しいです',
        romanized: 'Totemo oishii desu',
        english: 'It is very delicious',
        context: 'Warm compliment to the cook or chef.',
      },
      {
        id: 'jp-p-3',
        native: 'おかわりをお願いします',
        romanized: 'Okawari o onegai shimasu',
        english: 'Could I have a second helping, please?',
        context: 'Used at family tables or casual ramen counters.',
      },
      {
        id: 'jp-p-4',
        native: 'ごちそうさまでした',
        romanized: 'Gochisōsama deshita',
        english: 'Thank you for the wonderful meal',
        context: 'Said after finishing your bowl.',
      },
    ],
  },
  {
    id: 'french',
    language: 'French',
    nativeLanguageName: 'Français',
    languageCode: 'fr-FR',
    region: 'Normandy, France',
    level: 'Beginner',
    prepMinutes: 35,
    servingsBase: 4,
    imagePath: '/src/assets/images/recipe_french_galette_1796647270497.jpg',
    dishName: 'Normandy Apple Galette',
    nativeDishName: 'Galette aux Pommes de Normandie',
    romanizedDishName: 'Galette aux Pommes de Normandie',
    summary:
      'Fold cold butter into crisp pastry dough and arrange caramelized orchard apples while learning French baking verbs and partitive articles.',
    grammarFocus: 'Partitive articles (du, de la, des) & infinitive commands',
    ingredients: [
      {
        id: 'fr-ing-1',
        native: 'Farine de blé',
        romanized: 'fah-reen duh blay',
        english: 'All-purpose wheat flour',
        amount: 200,
        unit: 'g',
      },
      {
        id: 'fr-ing-2',
        native: 'Beurre demi-sel froid',
        romanized: 'burr duh-mee-sel frwah',
        english: 'Cold salted butter, cubed',
        amount: 115,
        unit: 'g',
      },
      {
        id: 'fr-ing-3',
        native: 'Pommes Honeycrisp',
        romanized: 'pohm',
        english: 'Crisp tart apples',
        amount: 3,
        unit: 'whole',
      },
      {
        id: 'fr-ing-4',
        native: 'Sucre roux',
        romanized: 'soo-kruh roo',
        english: 'Golden brown sugar',
        amount: 45,
        unit: 'g',
      },
      {
        id: 'fr-ing-5',
        native: 'Eau glacée',
        romanized: 'oh glah-say',
        english: 'Ice-cold water',
        amount: 60,
        unit: 'ml',
      },
      {
        id: 'fr-ing-6',
        native: 'Jaune d’œuf',
        romanized: 'zhohn duff',
        english: 'Egg yolk for glazing',
        amount: 1,
        unit: 'whole',
      },
    ],
    steps: [
      {
        id: 'fr-step-1',
        title: '01. Sabler the butter and flour',
        timerSeconds: 240,
        nativeInstruction:
          'Mélanger la farine avec le beurre froid du bout des doigts jusqu’à obtenir une texture sableuse.',
        romanizedInstruction:
          'May-lahn-zhay lah fah-reen ah-vek luh burr frwah doo boo day dwah.',
        englishInstruction:
          'Rub the cold butter into the flour with your fingertips until the mixture resembles coarse sand.',
        grammarTip:
          'French cookbooks use the infinitive verb (Mélanger) rather than the imperative for concise instructions, and du bout des doigts literally means "with the tip of the fingers".',
        highlightedTerms: [
          {
            term: 'Mélanger',
            romanized: 'may-lahn-zhay',
            meaning: 'to mix / blend',
            partOfSpeech: 'Verb (infinitive)',
          },
          {
            term: 'beurre froid',
            romanized: 'burr frwah',
            meaning: 'cold butter',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'sableuse',
            romanized: 'sah-bluhz',
            meaning: 'sandy / crumbly',
            partOfSpeech: 'Adjective',
          },
        ],
      },
      {
        id: 'fr-step-2',
        title: '02. Chill and roll the dough',
        timerSeconds: 300,
        nativeInstruction:
          'Ajouter l’eau glacée, former une boule puis étaler la pâte en un cercle rustique.',
        romanizedInstruction:
          'Ah-zhoo-tay loh glah-say, for-may oon bool pwee ay-tah-lay lah paht.',
        englishInstruction:
          'Add the ice water, shape into a smooth ball, and roll the pastry out into a rustic circle.',
        grammarTip:
          'Notice the feminine noun la pâte (the dough) takes the feminine indefinite article une boule (a ball) when shaped.',
        highlightedTerms: [
          {
            term: 'Ajouter',
            romanized: 'ah-zhoo-tay',
            meaning: 'to add',
            partOfSpeech: 'Verb (infinitive)',
          },
          {
            term: 'étaler',
            romanized: 'ay-tah-lay',
            meaning: 'to roll out / spread',
            partOfSpeech: 'Verb (infinitive)',
          },
          {
            term: 'la pâte',
            romanized: 'lah paht',
            meaning: 'the pastry dough',
            partOfSpeech: 'Noun (fem.)',
          },
        ],
      },
      {
        id: 'fr-step-3',
        title: '03. Fan the sliced apples',
        timerSeconds: 240,
        nativeInstruction:
          'Éplucher et trancher finement les pommes, puis les disposer en rosace au centre.',
        romanizedInstruction:
          'Ay-ploo-shay ay trahn-shay feen-mahn lay pohm, pwee lay dee-spoh-zay.',
        englishInstruction:
          'Peel and thinly slice the apples, then arrange them in an overlapping rosette at the center.',
        grammarTip:
          'Adverbs in French often end in -ment, formed from the feminine adjective: fine → finement (thinly).',
        highlightedTerms: [
          {
            term: 'trancher finement',
            romanized: 'trahn-shay feen-mahn',
            meaning: 'slice thinly',
            partOfSpeech: 'Verb + Adverb',
          },
          {
            term: 'les pommes',
            romanized: 'lay pohm',
            meaning: 'the apples',
            partOfSpeech: 'Noun (pl.)',
          },
          {
            term: 'en rosace',
            romanized: 'ahn roh-zahs',
            meaning: 'in a rosette pattern',
            partOfSpeech: 'Phrase',
          },
        ],
      },
      {
        id: 'fr-step-4',
        title: '04. Fold edges and bake golden',
        timerSeconds: 1800,
        nativeInstruction:
          'Rabattre les bords, dorer au jaune d’œuf et cuire au four jusqu’à ce que la croûte soit dorée.',
        romanizedInstruction:
          'Rah-bah-truh lay bor, doh-ray oh zhohn duff ay kweer oh foor.',
        englishInstruction:
          'Fold the edges inward, brush with egg yolk, and bake until the crust is deeply golden.',
        grammarTip:
          'Dorer means both "to gild with gold" and "to brush with egg wash / brown in the oven".',
        highlightedTerms: [
          {
            term: 'Rabattre',
            romanized: 'rah-bah-truh',
            meaning: 'to fold over',
            partOfSpeech: 'Verb (infinitive)',
          },
          {
            term: 'dorer',
            romanized: 'doh-ray',
            meaning: 'to glaze / golden-brown',
            partOfSpeech: 'Verb (infinitive)',
          },
          {
            term: 'cuire au four',
            romanized: 'kweer oh foor',
            meaning: 'bake in the oven',
            partOfSpeech: 'Verb phrase',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'fr-v-1',
        native: 'La pâte',
        romanized: 'lah paht',
        english: 'pastry dough',
        partOfSpeech: 'Noun (f.)',
        exampleNative: 'Laissez reposer la pâte.',
        exampleEnglish: 'Let the dough rest.',
      },
      {
        id: 'fr-v-2',
        native: 'Mélanger',
        romanized: 'may-lahn-zhay',
        english: 'to mix together',
        partOfSpeech: 'Verb',
        exampleNative: 'Mélanger le sucre et la cannelle.',
        exampleEnglish: 'Mix the sugar and cinnamon.',
      },
      {
        id: 'fr-v-3',
        native: 'Trancher',
        romanized: 'trahn-shay',
        english: 'to slice cleanly',
        partOfSpeech: 'Verb',
        exampleNative: 'Trancher les pommes en lamelles.',
        exampleEnglish: 'Slice the apples into thin strips.',
      },
      {
        id: 'fr-v-4',
        native: 'Dorer',
        romanized: 'doh-ray',
        english: 'to glaze / brown',
        partOfSpeech: 'Verb',
        exampleNative: 'Dorer la croûte au pinceau.',
        exampleEnglish: 'Brush the crust with glaze.',
      },
      {
        id: 'fr-v-5',
        native: 'Le four',
        romanized: 'luh foor',
        english: 'the oven',
        partOfSpeech: 'Noun (m.)',
        exampleNative: 'Préchauffer le four à 200 degrés.',
        exampleEnglish: 'Preheat the oven to 200 degrees.',
      },
      {
        id: 'fr-v-6',
        native: 'Beurre demi-sel',
        romanized: 'burr duh-mee-sel',
        english: 'lightly salted butter',
        partOfSpeech: 'Noun (m.)',
        exampleNative: 'Le beurre demi-sel relève les pommes.',
        exampleEnglish: 'Salted butter brightens the apples.',
      },
      {
        id: 'fr-v-7',
        native: 'Éplucher',
        romanized: 'ay-ploo-shay',
        english: 'to peel',
        partOfSpeech: 'Verb',
        exampleNative: 'Éplucher trois pommes fermes.',
        exampleEnglish: 'Peel three firm apples.',
      },
      {
        id: 'fr-v-8',
        native: 'Croûte',
        romanized: 'kroot',
        english: 'crust',
        partOfSpeech: 'Noun (f.)',
        exampleNative: 'Une croûte feuilletée et croustillante.',
        exampleEnglish: 'A flaky and crisp crust.',
      },
    ],
    quiz: [
      {
        id: 'fr-q-1',
        prompt: 'What does "étaler la pâte" direct you to do?',
        nativeCue: 'Étaler',
        options: [
          'Peel the apples',
          'Roll out the dough',
          'Preheat the oven',
          'Whip the egg yolk',
        ],
        correctIndex: 1,
        explanation:
          'Étaler means to roll out or spread flat, and la pâte is pastry dough.',
      },
      {
        id: 'fr-q-2',
        prompt: 'Which French verb means "to brush with egg wash until golden"?',
        options: ['Éplucher', 'Trancher', 'Dorer', 'Mélanger'],
        correctIndex: 2,
        explanation:
          'Dorer comes from or (gold) and refers to glazing pastry or browning gently.',
      },
      {
        id: 'fr-q-3',
        prompt: 'What is "le four" in a French recipe?',
        options: ['The rolling pin', 'The oven', 'The flour', 'The baking sheet'],
        correctIndex: 1,
        explanation: 'Le four is the oven; cuire au four means to bake.',
      },
      {
        id: 'fr-q-4',
        prompt: 'What does "finement" mean in "trancher finement"?',
        options: ['Quickly', 'Thinly / finely', 'Finally', 'Firmly'],
        correctIndex: 1,
        explanation:
          'Finement is the adverb from fin/fine, instructing you to cut thin, delicate slices.',
      },
    ],
    phrasebook: [
      {
        id: 'fr-p-1',
        native: 'Bon appétit !',
        romanized: 'Bohn ah-pay-tee',
        english: 'Enjoy your meal!',
        context: 'Classic warm wish before tasting.',
      },
      {
        id: 'fr-p-2',
        native: 'C’est un délice.',
        romanized: 'Say tun day-lees',
        english: 'It is a delight.',
        context: 'High praise for pastry or dessert.',
      },
      {
        id: 'fr-p-3',
        native: 'Une part de galette, s’il vous plaît.',
        romanized: 'Oon pahr duh gah-let, seel voo play',
        english: 'A slice of galette, please.',
        context: 'Ordering politely at a patisserie or café.',
      },
      {
        id: 'fr-p-4',
        native: 'Fait maison',
        romanized: 'Fay may-zohn',
        english: 'Homemade',
        context: 'Seen on bistro menus indicating dishes cooked in-house.',
      },
    ],
  },
  {
    id: 'italian',
    language: 'Italian',
    nativeLanguageName: 'Italiano',
    languageCode: 'it-IT',
    region: 'Genoa, Liguria',
    level: 'Beginner',
    prepMinutes: 20,
    servingsBase: 2,
    imagePath: '/src/assets/images/recipe_italian_pesto_1796647271292.jpg',
    dishName: 'Trofie al Pesto Genovese',
    nativeDishName: 'Trofie al Pesto Genovese',
    romanizedDishName: 'Troh-fee-eh ahl Peh-stoh Jeh-noh-veh-zeh',
    summary:
      'Crush sweet Ligurian basil and pine nuts in a marble mortar while practicing Italian culinary imperatives and plural noun endings.',
    grammarFocus: 'Informal imperatives (pestare → pesta) & diminutives',
    ingredients: [
      {
        id: 'it-ing-1',
        native: 'Trofie fresche',
        romanized: 'troh-fee-eh freh-skeh',
        english: 'Twisted Ligurian pasta',
        amount: 220,
        unit: 'g',
      },
      {
        id: 'it-ing-2',
        native: 'Basilico fresco',
        romanized: 'bah-zee-lee-koh',
        english: 'Sweet basil leaves',
        amount: 50,
        unit: 'g',
      },
      {
        id: 'it-ing-3',
        native: 'Pinoli tostati',
        romanized: 'pee-noh-lee toh-stah-tee',
        english: 'Toasted pine nuts',
        amount: 30,
        unit: 'g',
      },
      {
        id: 'it-ing-4',
        native: 'Parmigiano Reggiano',
        romanized: 'par-mee-jah-noh',
        english: 'Aged Parmigiano, grated',
        amount: 45,
        unit: 'g',
      },
      {
        id: 'it-ing-5',
        native: 'Olio extravergine d’oliva',
        romanized: 'oh-lee-oh',
        english: 'Extra-virgin olive oil',
        amount: 60,
        unit: 'ml',
      },
      {
        id: 'it-ing-6',
        native: 'Spicchio d’aglio',
        romanized: 'speek-kyoh dah-lyoh',
        english: 'Small garlic clove',
        amount: 1,
        unit: 'clove',
      },
    ],
    steps: [
      {
        id: 'it-step-1',
        title: '01. Crush garlic and pine nuts',
        timerSeconds: 180,
        nativeInstruction:
          'Nel mortaio di marmo, pesta l’aglio con il sale grosso e aggiungi i pinoli.',
        romanizedInstruction:
          'Nel mor-tah-yoh dee mar-moh, peh-stah lah-lyoh kon eel sah-leh gros-soh.',
        englishInstruction:
          'In a marble mortar, crush the garlic with coarse sea salt and work in the pine nuts.',
        grammarTip:
          'The word pesto comes directly from pestare (to pound or crush). Notice the informal imperative pesta! ("crush!").',
        highlightedTerms: [
          {
            term: 'mortaio',
            romanized: 'mor-tah-yoh',
            meaning: 'mortar',
            partOfSpeech: 'Noun (m.)',
          },
          {
            term: 'pesta',
            romanized: 'peh-stah',
            meaning: 'crush / pound',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'sale grosso',
            romanized: 'sah-leh gros-soh',
            meaning: 'coarse salt',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
      {
        id: 'it-step-2',
        title: '02. Bruise basil and emulsify',
        timerSeconds: 180,
        nativeInstruction:
          'Unisci le foglie di basilico, ruota il pestello e versa l’olio a filo.',
        romanizedInstruction:
          'Oo-nee-shee leh foh-lyeh dee bah-zee-lee-koh, rwoh-tah eel peh-stel-loh.',
        englishInstruction:
          'Fold in the basil leaves, rotate the pestle gently against the walls, and drizzle in olive oil.',
        grammarTip:
          'A filo literally means "like a thread" — the idiomatic Italian culinary phrase for pouring oil in a slow, steady drizzle.',
        highlightedTerms: [
          {
            term: 'foglie',
            romanized: 'foh-lyeh',
            meaning: 'leaves',
            partOfSpeech: 'Noun (f. pl.)',
          },
          {
            term: 'ruota',
            romanized: 'rwoh-tah',
            meaning: 'rotate / swirl',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'a filo',
            romanized: 'ah fee-loh',
            meaning: 'in a slow drizzle',
            partOfSpeech: 'Idiom',
          },
        ],
      },
      {
        id: 'it-step-3',
        title: '03. Cook trofie al dente',
        timerSeconds: 480,
        nativeInstruction:
          'Cuoci le trofie in acqua bollente salata finché non risultano al dente.',
        romanizedInstruction:
          'Kwoh-chee leh troh-fee-eh een ah-kwah bol-len-teh sah-lah-tah.',
        englishInstruction:
          'Boil the trofie in salted water until tender yet firm to the bite.',
        grammarTip:
          'Al dente translates literally to "to the tooth" — pasta with a slight resilient bite at its core.',
        highlightedTerms: [
          {
            term: 'Cuoci',
            romanized: 'kwoh-chee',
            meaning: 'cook / boil',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'acqua bollente',
            romanized: 'ah-kwah bol-len-teh',
            meaning: 'boiling water',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'al dente',
            romanized: 'ahl den-teh',
            meaning: 'firm to the bite',
            partOfSpeech: 'Culinary idiom',
          },
        ],
      },
      {
        id: 'it-step-4',
        title: '04. Mantecare off the heat',
        timerSeconds: 90,
        nativeInstruction:
          'Scola la pasta conservando un mestolo d’acqua di cottura e manteca con il pesto.',
        romanizedInstruction:
          'Skoh-lah lah pah-stah kon-ser-vahn-doh oon meh-stoh-loh dah-kwah.',
        englishInstruction:
          'Drain the pasta, reserve a ladle of cooking water, and toss off the heat with the pesto.',
        grammarTip:
          'Mantecare is a hallmark Italian verb meaning to toss or whip pasta with sauce and starchy water until glossy and creamy.',
        highlightedTerms: [
          {
            term: 'Scola',
            romanized: 'skoh-lah',
            meaning: 'drain',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'mestolo',
            romanized: 'meh-stoh-loh',
            meaning: 'ladle',
            partOfSpeech: 'Noun (m.)',
          },
          {
            term: 'manteca',
            romanized: 'mahn-teh-kah',
            meaning: 'emulsify / toss until creamy',
            partOfSpeech: 'Verb (imperative)',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'it-v-1',
        native: 'Pestare',
        romanized: 'peh-stah-reh',
        english: 'to pound / crush',
        partOfSpeech: 'Verb',
        exampleNative: 'Pestare il basilico delicatamente.',
        exampleEnglish: 'Crush the basil gently.',
      },
      {
        id: 'it-v-2',
        native: 'Scolare',
        romanized: 'skoh-lah-reh',
        english: 'to drain',
        partOfSpeech: 'Verb',
        exampleNative: 'Scolare la pasta al dente.',
        exampleEnglish: 'Drain the pasta al dente.',
      },
      {
        id: 'it-v-3',
        native: 'Aglio',
        romanized: 'ah-lyoh',
        english: 'garlic',
        partOfSpeech: 'Noun (m.)',
        exampleNative: 'Uno spicchio d’aglio fresco.',
        exampleEnglish: 'One clove of fresh garlic.',
      },
      {
        id: 'it-v-4',
        native: 'Foglie',
        romanized: 'foh-lyeh',
        english: 'leaves',
        partOfSpeech: 'Noun (f. pl.)',
        exampleNative: 'Foglie di basilico asciutte.',
        exampleEnglish: 'Dry basil leaves.',
      },
      {
        id: 'it-v-5',
        native: 'Acqua di cottura',
        romanized: 'ah-kwah dee kot-too-rah',
        english: 'pasta cooking water',
        partOfSpeech: 'Noun phrase',
        exampleNative: 'Aggiungi poca acqua di cottura.',
        exampleEnglish: 'Add a little cooking water.',
      },
      {
        id: 'it-v-6',
        native: 'Mestolo',
        romanized: 'meh-stoh-loh',
        english: 'ladle',
        partOfSpeech: 'Noun (m.)',
        exampleNative: 'Prendi un mestolo di brodo.',
        exampleEnglish: 'Take a ladle of broth.',
      },
      {
        id: 'it-v-7',
        native: 'Mantecare',
        romanized: 'mahn-teh-kah-reh',
        english: 'to toss into a glossy sauce',
        partOfSpeech: 'Verb',
        exampleNative: 'Mantecare lontano dal fuoco.',
        exampleEnglish: 'Emulsify away from the flame.',
      },
      {
        id: 'it-v-8',
        native: 'Pinoli',
        romanized: 'pee-noh-lee',
        english: 'pine nuts',
        partOfSpeech: 'Noun (m. pl.)',
        exampleNative: 'I pinoli danno cremosità.',
        exampleEnglish: 'Pine nuts give creaminess.',
      },
    ],
    quiz: [
      {
        id: 'it-q-1',
        prompt: 'What does "versare l’olio a filo" tell you to do?',
        nativeCue: 'a filo',
        options: [
          'Pour olive oil in a thin, steady drizzle',
          'Heat the oil until smoking',
          'Strain the oil through cloth',
          'Measure two tablespoons',
        ],
        correctIndex: 0,
        explanation:
          'A filo means "like a thread" — pouring slowly so the sauce emulsifies.',
      },
      {
        id: 'it-q-2',
        prompt: 'Which Italian verb means "to drain" pasta?',
        options: ['Pestare', 'Scolare', 'Ruotare', 'Unire'],
        correctIndex: 1,
        explanation: 'Scolare means to drain liquid through a colander.',
      },
      {
        id: 'it-q-3',
        prompt: 'Where does the word "pesto" originate?',
        options: [
          'From pasta',
          'From pestare (to pound/crush)',
          'From pinoli (pine nuts)',
          'From piatto (plate)',
        ],
        correctIndex: 1,
        explanation:
          'Pesto is the past participle of pestare, referring to crushing herbs in a mortar.',
      },
      {
        id: 'it-q-4',
        prompt: 'What is "un mestolo"?',
        options: ['A wooden board', 'A garlic clove', 'A ladle', 'A mortar'],
        correctIndex: 2,
        explanation:
          'Un mestolo is a kitchen ladle, often used to scoop starchy pasta water.',
      },
    ],
    phrasebook: [
      {
        id: 'it-p-1',
        native: 'Buon appetito!',
        romanized: 'Bwohn ahp-peh-tee-toh',
        english: 'Enjoy your meal!',
        context: 'Exchanged warmly around any Italian table.',
      },
      {
        id: 'it-p-2',
        native: 'È buonissimo!',
        romanized: 'Eh bwoh-nees-see-moh',
        english: 'It is extraordinarily good!',
        context: 'The -issimo suffix amplifies buono (good).',
      },
      {
        id: 'it-p-3',
        native: 'Un altro po’ di parmigiano, per favore.',
        romanized: 'Oon ahl-troh poh dee par-mee-jah-noh',
        english: 'A little more Parmigiano, please.',
        context: 'Polite table request.',
      },
      {
        id: 'it-p-4',
        native: 'Fatto a mano',
        romanized: 'Faht-toh ah mah-noh',
        english: 'Handmade',
        context: 'Describes fresh pasta rolled or twisted by hand.',
      },
    ],
  },
  {
    id: 'spanish',
    language: 'Spanish',
    nativeLanguageName: 'Español',
    languageCode: 'es-ES',
    region: 'Valencia, Spain',
    level: 'Intermediate',
    prepMinutes: 40,
    servingsBase: 4,
    imagePath: '/src/assets/images/recipe_spanish_paella_1796647271228.jpg',
    dishName: 'Valencian Saffron Paella',
    nativeDishName: 'Paella de Verduras y Azafrán',
    romanizedDishName: 'Pah-eh-yah deh Behr-doo-rahs ee Ah-zah-frahn',
    summary:
      'Toast short-grain bomba rice with saffron threads and roasted peppers to form crisp socarrat while mastering Spanish subjunctive timing clauses.',
    grammarFocus: 'Time clauses with hasta que & Spanish culinary verbs',
    ingredients: [
      {
        id: 'es-ing-1',
        native: 'Arroz bomba',
        romanized: 'ah-rrohs bohm-bah',
        english: 'Short-grain paella rice',
        amount: 320,
        unit: 'g',
      },
      {
        id: 'es-ing-2',
        native: 'Hebras de azafrán',
        romanized: 'eh-brahs deh ah-zah-frahn',
        english: 'Saffron threads',
        amount: 1,
        unit: 'pinch',
      },
      {
        id: 'es-ing-3',
        native: 'Pimiento rojo',
        romanized: 'pee-mee-ehn-toh roh-hoh',
        english: 'Sweet red bell pepper',
        amount: 1,
        unit: 'whole',
      },
      {
        id: 'es-ing-4',
        native: 'Corazones de alcachofa',
        romanized: 'koh-rah-soh-nehs',
        english: 'Quartered artichoke hearts',
        amount: 200,
        unit: 'g',
      },
      {
        id: 'es-ing-5',
        native: 'Caldo de verduras',
        romanized: 'kahl-doh',
        english: 'Hot vegetable broth',
        amount: 900,
        unit: 'ml',
      },
      {
        id: 'es-ing-6',
        native: 'Pimentón dulce',
        romanized: 'pee-mehn-tohn dool-seh',
        english: 'Smoked sweet paprika',
        amount: 1,
        unit: 'tsp',
      },
    ],
    steps: [
      {
        id: 'es-step-1',
        title: '01. Build the sofrito base',
        timerSeconds: 360,
        nativeInstruction:
          'Sofríe el pimiento rojo y las alcachofas en aceite de oliva hasta que estén tiernos.',
        romanizedInstruction:
          'Soh-free-eh el pee-mee-ehn-toh roh-hoh ahs-tah keh eh-stehn tee-ehr-nohs.',
        englishInstruction:
          'Sauté the red pepper and artichokes in olive oil until tender and lightly caramelized.',
        grammarTip:
          'Hasta que ("until") triggers the subjunctive estén when describing an anticipated future state of readiness in cooking.',
        highlightedTerms: [
          {
            term: 'Sofríe',
            romanized: 'soh-free-eh',
            meaning: 'sauté gently',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'hasta que',
            romanized: 'ahs-tah keh',
            meaning: 'until',
            partOfSpeech: 'Conjunction',
          },
          {
            term: 'tiernos',
            romanized: 'tee-ehr-nohs',
            meaning: 'tender',
            partOfSpeech: 'Adjective (pl.)',
          },
        ],
      },
      {
        id: 'es-step-2',
        title: '02. Infuse paprika and rice',
        timerSeconds: 150,
        nativeInstruction:
          'Añade el pimentón, remueve rápido y nacara el arroz antes de verter el caldo.',
        romanizedInstruction:
          'Ah-nyah-deh el pee-mehn-tohn, reh-mweh-beh rah-pee-doh ee nah-kah-rah el ah-rrohs.',
        englishInstruction:
          'Add the paprika, stir quickly so it does not burn, and toast the rice grains before pouring the broth.',
        grammarTip:
          'Nacarar comes from nácar (mother-of-pearl): toasting rice in oil until the edges turn translucent and pearly.',
        highlightedTerms: [
          {
            term: 'Añade',
            romanized: 'ah-nyah-deh',
            meaning: 'add',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'remueve',
            romanized: 'reh-mweh-beh',
            meaning: 'stir',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'nacara',
            romanized: 'nah-kah-rah',
            meaning: 'toast until pearly',
            partOfSpeech: 'Verb (imperative)',
          },
        ],
      },
      {
        id: 'es-step-3',
        title: '03. Simmer without stirring',
        timerSeconds: 960,
        nativeInstruction:
          'Reparte el azafrán y cocina a fuego medio sin remover para que se forme el socarrat.',
        romanizedInstruction:
          'Reh-pahr-teh el ah-zah-frahn ee koh-see-nah ah fweh-goh meh-dee-oh.',
        englishInstruction:
          'Distribute the saffron and simmer over medium heat without stirring so the crisp bottom crust forms.',
        grammarTip:
          'Sin + infinitive (sin remover) means "without stirring" — the golden rule of authentic Valencian paella.',
        highlightedTerms: [
          {
            term: 'azafrán',
            romanized: 'ah-zah-frahn',
            meaning: 'saffron',
            partOfSpeech: 'Noun (m.)',
          },
          {
            term: 'fuego medio',
            romanized: 'fweh-goh meh-dee-oh',
            meaning: 'medium heat',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'sin remover',
            romanized: 'seen reh-moh-behr',
            meaning: 'without stirring',
            partOfSpeech: 'Prep. + Infinitive',
          },
        ],
      },
      {
        id: 'es-step-4',
        title: '04. Rest and garnish with lemon',
        timerSeconds: 300,
        nativeInstruction:
          'Retira la paella del fuego, deja reposar cinco minutos y sirve con gajos de limón.',
        romanizedInstruction:
          'Reh-tee-rah lah pah-eh-yah del fweh-goh, deh-hah reh-poh-sahr.',
        englishInstruction:
          'Remove the pan from the heat, let it rest five minutes covered, and serve with lemon wedges.',
        grammarTip:
          'In Valencia, "paella" originally names the wide two-handled pan itself before the rice dish cooked inside it.',
        highlightedTerms: [
          {
            term: 'Retira',
            romanized: 'reh-tee-rah',
            meaning: 'remove',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'reposar',
            romanized: 'reh-poh-sahr',
            meaning: 'to rest',
            partOfSpeech: 'Verb (infinitive)',
          },
          {
            term: 'gajos de limón',
            romanized: 'gah-hohs deh lee-mohn',
            meaning: 'lemon wedges',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'es-v-1',
        native: 'Sofreír',
        romanized: 'soh-freh-eer',
        english: 'to sauté gently',
        partOfSpeech: 'Verb',
        exampleNative: 'Sofreír la cebolla a fuego lento.',
        exampleEnglish: 'Sauté the onion over slow heat.',
      },
      {
        id: 'es-v-2',
        native: 'Azafrán',
        romanized: 'ah-zah-frahn',
        english: 'saffron',
        partOfSpeech: 'Noun (m.)',
        exampleNative: 'El azafrán da color dorado.',
        exampleEnglish: 'Saffron gives a golden color.',
      },
      {
        id: 'es-v-3',
        native: 'Caldo',
        romanized: 'kahl-doh',
        english: 'broth / stock',
        partOfSpeech: 'Noun (m.)',
        exampleNative: 'El caldo debe estar muy caliente.',
        exampleEnglish: 'The broth should be very hot.',
      },
      {
        id: 'es-v-4',
        native: 'Remover',
        romanized: 'reh-moh-behr',
        english: 'to stir',
        partOfSpeech: 'Verb',
        exampleNative: 'Cocinar sin remover el arroz.',
        exampleEnglish: 'Cook without stirring the rice.',
      },
      {
        id: 'es-v-5',
        native: 'Pimentón',
        romanized: 'pee-mehn-tohn',
        english: 'paprika',
        partOfSpeech: 'Noun (m.)',
        exampleNative: 'Una cucharadita de pimentón dulce.',
        exampleEnglish: 'One teaspoon of sweet paprika.',
      },
      {
        id: 'es-v-6',
        native: 'Reposar',
        romanized: 'reh-poh-sahr',
        english: 'to rest / settle',
        partOfSpeech: 'Verb',
        exampleNative: 'Dejar reposar cinco minutos.',
        exampleEnglish: 'Let rest for five minutes.',
      },
      {
        id: 'es-v-7',
        native: 'Tierno',
        romanized: 'tee-ehr-noh',
        english: 'tender',
        partOfSpeech: 'Adjective',
        exampleNative: 'Las verduras están tiernas.',
        exampleEnglish: 'The vegetables are tender.',
      },
      {
        id: 'es-v-8',
        native: 'Gajo',
        romanized: 'gah-hoh',
        english: 'citrus wedge / segment',
        partOfSpeech: 'Noun (m.)',
        exampleNative: 'Exprimir un gajo de limón.',
        exampleEnglish: 'Squeeze a wedge of lemon.',
      },
    ],
    quiz: [
      {
        id: 'es-q-1',
        prompt: 'What does "sin remover" instruct you to do while the paella simmers?',
        nativeCue: 'sin remover',
        options: [
          'Stir continuously',
          'Cook without stirring',
          'Remove from the pan',
          'Add extra broth',
        ],
        correctIndex: 1,
        explanation:
          'Sin means "without" and remover means "to stir" — essential for forming crisp socarrat.',
      },
      {
        id: 'es-q-2',
        prompt: 'Which spice is "azafrán"?',
        options: ['Smoked paprika', 'Saffron', 'Rosemary', 'Cumin'],
        correctIndex: 1,
        explanation:
          'Azafrán is saffron, borrowed into Spanish from Arabic az-za‘farān.',
      },
      {
        id: 'es-q-3',
        prompt: 'What does the culinary verb "nacarar" describe?',
        options: [
          'Peeling artichokes',
          'Toasting rice until pearly',
          'Slicing lemon wedges',
          'Boiling stock',
        ],
        correctIndex: 1,
        explanation:
          'Nacarar means coating and toasting rice in oil until the grains turn pearlescent.',
      },
      {
        id: 'es-q-4',
        prompt: 'What should you do when a recipe says "deja reposar"?',
        options: [
          'Increase the heat',
          'Let the dish rest',
          'Serve immediately',
          'Wash the pan',
        ],
        correctIndex: 1,
        explanation:
          'Dejar reposar means to let the rice rest off the heat so moisture equalizes.',
      },
    ],
    phrasebook: [
      {
        id: 'es-p-1',
        native: '¡Que aproveche!',
        romanized: 'Keh ah-proh-beh-cheh',
        english: 'Enjoy your meal!',
        context: 'Friendly Spanish greeting when sitting down to eat.',
      },
      {
        id: 'es-p-2',
        native: 'Está riquísimo.',
        romanized: 'Eh-stah ree-kee-see-moh',
        english: 'It is delicious.',
        context: 'Everyday expression of delight at the table.',
      },
      {
        id: 'es-p-3',
        native: '¿Me pasas el limón, por favor?',
        romanized: 'Meh pah-sahs el lee-mohn',
        english: 'Could you pass me the lemon, please?',
        context: 'Casual family-style table request.',
      },
      {
        id: 'es-p-4',
        native: 'En su punto',
        romanized: 'Ehn soo poon-toh',
        english: 'Cooked to perfection',
        context: 'Used when rice or meat has ideal texture.',
      },
    ],
  },
  {
    id: 'korean',
    language: 'Korean',
    nativeLanguageName: '한국어',
    languageCode: 'ko-KR',
    region: 'Seoul, South Korea',
    level: 'Beginner',
    prepMinutes: 20,
    servingsBase: 2,
    imagePath: '/src/assets/images/recipe_korean_pajeon_1796647271127.jpg',
    dishName: 'Crispy Scallion Pajeon',
    nativeDishName: '바삭한 파전',
    romanizedDishName: 'Basakhan Pajeon',
    summary:
      'Pan-fry whole spring onions in icy crisp batter with soy-vinegar dipping sauce while learning Korean texture words and polite recipe endings.',
    grammarFocus: 'Polite procedural endings (-세요) & mimetic texture words',
    ingredients: [
      {
        id: 'ko-ing-1',
        native: '쪽파',
        romanized: 'jjokpa',
        english: 'Thin scallions',
        amount: 140,
        unit: 'g',
      },
      {
        id: 'ko-ing-2',
        native: '부침가루',
        romanized: 'buchimgaru',
        english: 'Korean pancake mix',
        amount: 120,
        unit: 'g',
      },
      {
        id: 'ko-ing-3',
        native: '차가운 물',
        romanized: 'chagaun mul',
        english: 'Ice-cold water',
        amount: 160,
        unit: 'ml',
      },
      {
        id: 'ko-ing-4',
        native: '간장',
        romanized: 'ganjang',
        english: 'Soy sauce',
        amount: 30,
        unit: 'ml',
      },
      {
        id: 'ko-ing-5',
        native: '식초',
        romanized: 'sikcho',
        english: 'Rice vinegar',
        amount: 15,
        unit: 'ml',
      },
      {
        id: 'ko-ing-6',
        native: '통깨',
        romanized: 'tongkkae',
        english: 'Toasted sesame seeds',
        amount: 1,
        unit: 'tbsp',
      },
    ],
    steps: [
      {
        id: 'ko-step-1',
        title: '01. Whisk ice-cold batter',
        timerSeconds: 120,
        nativeInstruction:
          '그릇에 부침가루와 차가운 물을 넣고 가볍게 섞으세요.',
        romanizedInstruction:
          'Geureuse buchimgaruwa chagaun mureul neoko gabyeopge seokkeuseyo.',
        englishInstruction:
          'Combine pancake mix and ice-cold water in a bowl and whisk lightly until smooth.',
        grammarTip:
          'Adding -(으)세요 (-seyo) to a verb stem creates a polite, encouraging recipe instruction ("please mix").',
        highlightedTerms: [
          {
            term: '부침가루',
            romanized: 'buchimgaru',
            meaning: 'savory pancake flour',
            partOfSpeech: 'Noun',
          },
          {
            term: '차가운 물',
            romanized: 'chagaun mul',
            meaning: 'ice-cold water',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: '섞으세요',
            romanized: 'seokkeuseyo',
            meaning: 'please mix',
            partOfSpeech: 'Verb (polite)',
          },
        ],
      },
      {
        id: 'ko-step-2',
        title: '02. Pan-fry until crisp',
        timerSeconds: 240,
        nativeInstruction:
          '달군 팬에 기름을 두르고 쪽파와 반죽을 올려 노릇노릇하게 부치세요.',
        romanizedInstruction:
          'Dalgun paene gireumeul dureugo jjokpawa banjugeul ollyeo noreutnoreuthage buchiseyo.',
        englishInstruction:
          'Coat a hot pan with oil, lay down the scallions and batter, and pan-fry until golden brown.',
        grammarTip:
          'Korean is rich in sensory mimetic words! Noreutnoreut describes a warm, appetizing golden-brown crispness.',
        highlightedTerms: [
          {
            term: '기름',
            romanized: 'gireum',
            meaning: 'cooking oil',
            partOfSpeech: 'Noun',
          },
          {
            term: '노릇노릇하게',
            romanized: 'noreutnoreuthage',
            meaning: 'golden and crisp',
            partOfSpeech: 'Adverb (mimetic)',
          },
          {
            term: '부치세요',
            romanized: 'buchiseyo',
            meaning: 'please pan-fry',
            partOfSpeech: 'Verb (polite)',
          },
        ],
      },
      {
        id: 'ko-step-3',
        title: '03. Flip once with confidence',
        timerSeconds: 180,
        nativeInstruction:
          '가장자리가 바삭해지면 뒤집개로 한 번 뒤집어 주세요.',
        romanizedInstruction:
          'Gajangjariga basakhaejimyeon dwijipgaero han beon dwijibeo juseyo.',
        englishInstruction:
          'Once the edges turn crispy, flip the pancake once with a wide spatula.',
        grammarTip:
          'Basak-hada means crisp and crunchy — the quintessential sound and texture of rainy-day pajeon.',
        highlightedTerms: [
          {
            term: '바삭해지면',
            romanized: 'basakhaejimyeon',
            meaning: 'when it turns crispy',
            partOfSpeech: 'Verb clause',
          },
          {
            term: '뒤집개',
            romanized: 'dwijipgae',
            meaning: 'spatula / turner',
            partOfSpeech: 'Noun',
          },
          {
            term: '뒤집어 주세요',
            romanized: 'dwijibeo juseyo',
            meaning: 'please flip it over',
            partOfSpeech: 'Verb phrase',
          },
        ],
      },
      {
        id: 'ko-step-4',
        title: '04. Mix soy dipping sauce',
        timerSeconds: 90,
        nativeInstruction:
          '간장, 식초, 통깨를 섞어 양념장을 만들어 곁들여 내세요.',
        romanizedInstruction:
          'Ganjang, sikcho, tongkkaereul seokkeo yangnyeomjangeul mandeureo gyeotdeuryeo naeseyo.',
        englishInstruction:
          'Stir soy sauce, vinegar, and sesame seeds into a dipping sauce and serve alongside the sliced pancake.',
        grammarTip:
          'Notice how pa (파, scallion) + jeon (전, pan-fried dish) literally builds the name Pajeon.',
        highlightedTerms: [
          {
            term: '간장',
            romanized: 'ganjang',
            meaning: 'soy sauce',
            partOfSpeech: 'Noun',
          },
          {
            term: '양념장',
            romanized: 'yangnyeomjang',
            meaning: 'seasoned dipping sauce',
            partOfSpeech: 'Noun',
          },
          {
            term: '내세요',
            romanized: 'naeseyo',
            meaning: 'please serve',
            partOfSpeech: 'Verb (polite)',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'ko-v-1',
        native: '쪽파',
        romanized: 'jjokpa',
        english: 'thin scallions',
        partOfSpeech: 'Noun',
        exampleNative: '쪽파를 길게 썰어요.',
        exampleEnglish: 'Slice the scallions into long pieces.',
      },
      {
        id: 'ko-v-2',
        native: '반죽',
        romanized: 'banjuk',
        english: 'batter / dough',
        partOfSpeech: 'Noun',
        exampleNative: '반죽을 얇게 펴세요.',
        exampleEnglish: 'Spread the batter thinly.',
      },
      {
        id: 'ko-v-3',
        native: '바삭하다',
        romanized: 'basakhada',
        english: 'to be crispy',
        partOfSpeech: 'Adjective',
        exampleNative: '겉이 아주 바삭해요.',
        exampleEnglish: 'The outside is very crispy.',
      },
      {
        id: 'ko-v-4',
        native: '섞다',
        romanized: 'seokda',
        english: 'to mix / blend',
        partOfSpeech: 'Verb',
        exampleNative: '재료를 골고루 섞으세요.',
        exampleEnglish: 'Mix the ingredients evenly.',
      },
      {
        id: 'ko-v-5',
        native: '뒤집다',
        romanized: 'dwijipda',
        english: 'to flip over',
        partOfSpeech: 'Verb',
        exampleNative: '노릇해지면 뒤집어요.',
        exampleEnglish: 'Flip it once golden.',
      },
      {
        id: 'ko-v-6',
        native: '간장',
        romanized: 'ganjang',
        english: 'soy sauce',
        partOfSpeech: 'Noun',
        exampleNative: '간장을 조금만 찍어 드세요.',
        exampleEnglish: 'Dip lightly in soy sauce.',
      },
      {
        id: 'ko-v-7',
        native: '기름',
        romanized: 'gireum',
        english: 'oil',
        partOfSpeech: 'Noun',
        exampleNative: '팬에 기름을 넉넉히 두르세요.',
        exampleEnglish: 'Coat the pan generously with oil.',
      },
      {
        id: 'ko-v-8',
        native: '노릇노릇',
        romanized: 'noreutnoreut',
        english: 'golden-brown',
        partOfSpeech: 'Mimetic adverb',
        exampleNative: '노릇노릇하게 구웠어요.',
        exampleEnglish: 'Cooked until golden-brown.',
      },
    ],
    quiz: [
      {
        id: 'ko-q-1',
        prompt: 'What does the texture word "바삭하다 (basakhada)" mean?',
        nativeCue: '바삭한 파전',
        options: ['Spicy', 'Crispy / crunchy', 'Chewy', 'Sweet'],
        correctIndex: 1,
        explanation:
          'Basakhada describes a light, audible crispness — ideal for pajeon edges.',
      },
      {
        id: 'ko-q-2',
        prompt: 'What are the two roots of the word "파전 (pajeon)"?',
        options: [
          'Garlic + soup',
          'Scallion (pa) + pan-fried dish (jeon)',
          'Rice + soy sauce',
          'Sesame + flour',
        ],
        correctIndex: 1,
        explanation:
          'Pa means scallion and jeon means savory pan-fried pancake.',
      },
      {
        id: 'ko-q-3',
        prompt: 'Which verb tells you to flip the pancake over?',
        options: ['섞으세요', '부치세요', '뒤집어 주세요', '내세요'],
        correctIndex: 2,
        explanation:
          'Dwijipda means to turn or flip over; dwijipgae is a spatula.',
      },
      {
        id: 'ko-q-4',
        prompt: 'What is "간장 (ganjang)"?',
        options: ['Rice vinegar', 'Soy sauce', 'Toasted sesame', 'Cold water'],
        correctIndex: 1,
        explanation:
          'Ganjang is Korean soy sauce, the foundation of the dipping sauce.',
      },
    ],
    phrasebook: [
      {
        id: 'ko-p-1',
        native: '잘 먹겠습니다',
        romanized: 'Jal meokgetseumnida',
        english: 'I will eat well (thank you for this meal)',
        context: 'Polite gratitude spoken before eating.',
      },
      {
        id: 'ko-p-2',
        native: '정말 맛있어요',
        romanized: 'Jeongmal masisseoyo',
        english: 'It is really delicious',
        context: 'Everyday expression of praise.',
      },
      {
        id: 'ko-p-3',
        native: '잘 먹었습니다',
        romanized: 'Jal meogeotseumnida',
        english: 'I ate well (thank you)',
        context: 'Spoken after finishing the dish.',
      },
      {
        id: 'ko-p-4',
        native: '비 오는 날엔 파전이죠',
        romanized: 'Bi oneun naren pajeonijyo',
        english: 'On rainy days, nothing beats pajeon',
        context: 'Beloved Korean cultural saying linking rain sounds to sizzling batter.',
      },
    ],
  },
  {
    id: 'arabic',
    language: 'Arabic',
    nativeLanguageName: 'العربية',
    languageCode: 'ar-SA',
    region: 'Fez, Morocco',
    level: 'Intermediate',
    prepMinutes: 45,
    servingsBase: 4,
    imagePath: '/src/assets/images/recipe_moroccan_tagine_1796647272505.jpg',
    dishName: 'Chickpea & Lemon Tagine',
    nativeDishName: 'طاجين الحمص والليمون المخلل',
    romanizedDishName: 'Ṭājīn al-Ḥummus wa al-Laymūn al-Mukhallal',
    summary:
      'Braise tender chickpeas with saffron, preserved lemon, and green olives in clay while learning Arabic spice roots and gentle simmer commands.',
    grammarFocus: 'Definite prefix al- (الـ) & three-letter consonantal roots',
    ingredients: [
      {
        id: 'ar-ing-1',
        native: 'حمص منقوع ومطبوخ',
        romanized: 'ḥummus maṭbūkh',
        english: 'Cooked chickpeas',
        amount: 400,
        unit: 'g',
      },
      {
        id: 'ar-ing-2',
        native: 'ليمون مخلل',
        romanized: 'laymūn mukhallal',
        english: 'Preserved lemon wedges',
        amount: 2,
        unit: 'halves',
      },
      {
        id: 'ar-ing-3',
        native: 'زيتون أخضر',
        romanized: 'zaytūn akhḍar',
        english: 'Pitted green olives',
        amount: 90,
        unit: 'g',
      },
      {
        id: 'ar-ing-4',
        native: 'زعفران',
        romanized: 'za‘farān',
        english: 'Saffron threads',
        amount: 1,
        unit: 'pinch',
      },
      {
        id: 'ar-ing-5',
        native: 'كزبرة طازجة',
        romanized: 'kuzbara ṭāzija',
        english: 'Fresh cilantro leaves',
        amount: 25,
        unit: 'g',
      },
      {
        id: 'ar-ing-6',
        native: 'زيت زيتون',
        romanized: 'zayt zaytūn',
        english: 'Olive oil',
        amount: 45,
        unit: 'ml',
      },
    ],
    steps: [
      {
        id: 'ar-step-1',
        title: '01. Bloom spices in olive oil',
        timerSeconds: 180,
        nativeInstruction:
          'سخّن زيت الزيتون في الطاجين وأضف البصل والزعفران والكمون.',
        romanizedInstruction:
          'Sakhkhin zayt az-zaytūn fī aṭ-ṭājīn wa aḍif al-baṣal wa az-za‘farān.',
        englishInstruction:
          'Warm the olive oil in the tagine base and stir in onion, saffron, and cumin.',
        grammarTip:
          'Notice how Arabic definite article al- assimilates before "sun letters" like z and t: al-za‘farān sounds like az-za‘farān.',
        highlightedTerms: [
          {
            term: 'سخّن',
            romanized: 'sakhkhin',
            meaning: 'warm / heat up',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'زيت الزيتون',
            romanized: 'zayt az-zaytūn',
            meaning: 'olive oil',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'الزعفران',
            romanized: 'az-za‘farān',
            meaning: 'the saffron',
            partOfSpeech: 'Noun',
          },
        ],
      },
      {
        id: 'ar-step-2',
        title: '02. Simmer chickpeas gently',
        timerSeconds: 900,
        nativeInstruction:
          'أضف الحمص والمرق واترك الطاجين ينضج على نار هادئة.',
        romanizedInstruction:
          'Aḍif al-ḥummus wa al-maraq wa utruk aṭ-ṭājīn yanḍaj ‘alā nār hādi’a.',
        englishInstruction:
          'Add the chickpeas and broth, cover with the conical lid, and let simmer over a calm flame.',
        grammarTip:
          '‘Alā nār hādi’a literally translates to "on a quiet/calm fire" — the universal Arabic recipe idiom for low simmer.',
        highlightedTerms: [
          {
            term: 'الحمص',
            romanized: 'al-ḥummus',
            meaning: 'the chickpeas',
            partOfSpeech: 'Noun',
          },
          {
            term: 'اترك',
            romanized: 'utruk',
            meaning: 'leave / let',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'نار هادئة',
            romanized: 'nār hādi’a',
            meaning: 'gentle / quiet heat',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
      {
        id: 'ar-step-3',
        title: '03. Fold in olives and preserved lemon',
        timerSeconds: 300,
        nativeInstruction:
          'ضع شرائح الليمون المخلل والزيتون الأخضر فوق الحمص.',
        romanizedInstruction:
          'Ḍa‘ sharā’iḥ al-laymūn al-mukhallal wa az-zaytūn al-akhḍar.',
        englishInstruction:
          'Arrange the preserved lemon peel and green olives over the simmering chickpeas.',
        grammarTip:
          'Adjectives follow the noun in Arabic and match its definiteness: al-laymūn al-mukhallal ("the lemon, the pickled").',
        highlightedTerms: [
          {
            term: 'ليمون مخلل',
            romanized: 'laymūn mukhallal',
            meaning: 'preserved lemon',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'زيتون أخضر',
            romanized: 'zaytūn akhḍar',
            meaning: 'green olives',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
      {
        id: 'ar-step-4',
        title: '04. Finish with fresh cilantro',
        timerSeconds: 60,
        nativeInstruction:
          'زيّن الطاجين بالكزبرة الطازجة وقدّمه ساخناً مع الخبز.',
        romanizedInstruction:
          'Zayyin aṭ-ṭājīn bil-kuzbara aṭ-ṭāzija wa qaddimhu sākhinan ma‘a al-khubz.',
        englishInstruction:
          'Garnish the tagine with fresh cilantro leaves and serve piping hot with crusty bread.',
        grammarTip:
          'Qaddimhu attaches the pronoun suffix -hu ("it") directly onto the imperative verb qaddim ("serve!").',
        highlightedTerms: [
          {
            term: 'زيّن',
            romanized: 'zayyin',
            meaning: 'garnish / adorn',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'كزبرة طازجة',
            romanized: 'kuzbara ṭāzija',
            meaning: 'fresh cilantro',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'الخبز',
            romanized: 'al-khubz',
            meaning: 'the bread',
            partOfSpeech: 'Noun',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'ar-v-1',
        native: 'طاجين',
        romanized: 'ṭājīn',
        english: 'clay tagine pot / stew',
        partOfSpeech: 'Noun',
        exampleNative: 'نطبخ في الطاجين الفخاري.',
        exampleEnglish: 'We cook in the clay tagine.',
      },
      {
        id: 'ar-v-2',
        native: 'حمص',
        romanized: 'ḥummus',
        english: 'chickpeas',
        partOfSpeech: 'Noun',
        exampleNative: 'الحمص غني بالبروتين.',
        exampleEnglish: 'Chickpeas are rich in protein.',
      },
      {
        id: 'ar-v-3',
        native: 'نار هادئة',
        romanized: 'nār hādi’a',
        english: 'low / calm heat',
        partOfSpeech: 'Phrase',
        exampleNative: 'اطبخ على نار هادئة.',
        exampleEnglish: 'Cook over gentle heat.',
      },
      {
        id: 'ar-v-4',
        native: 'زيتون',
        romanized: 'zaytūn',
        english: 'olives',
        partOfSpeech: 'Noun',
        exampleNative: 'زيت الزيتون من الزيتون.',
        exampleEnglish: 'Olive oil comes from olives.',
      },
      {
        id: 'ar-v-5',
        native: 'كزبرة',
        romanized: 'kuzbara',
        english: 'cilantro / coriander',
        partOfSpeech: 'Noun',
        exampleNative: 'أضف الكزبرة الطازجة.',
        exampleEnglish: 'Add fresh cilantro.',
      },
      {
        id: 'ar-v-6',
        native: 'طازج',
        romanized: 'ṭāzaj',
        english: 'fresh',
        partOfSpeech: 'Adjective',
        exampleNative: 'خبز طازج ودافئ.',
        exampleEnglish: 'Fresh and warm bread.',
      },
      {
        id: 'ar-v-7',
        native: 'زيّن',
        romanized: 'zayyin',
        english: 'garnish / decorate',
        partOfSpeech: 'Verb',
        exampleNative: 'زيّن الطبق بالأعشاب.',
        exampleEnglish: 'Garnish the dish with herbs.',
      },
      {
        id: 'ar-v-8',
        native: 'الخبز',
        romanized: 'al-khubz',
        english: 'bread',
        partOfSpeech: 'Noun',
        exampleNative: 'نغمس المرق بالخبز.',
        exampleEnglish: 'We scoop the sauce with bread.',
      },
    ],
    quiz: [
      {
        id: 'ar-q-1',
        prompt: 'What does "على نار هادئة (‘alā nār hādi’a)" instruct you to do?',
        nativeCue: 'نار هادئة',
        options: [
          'Sear on high heat',
          'Simmer on a calm, low flame',
          'Chill in the fridge',
          'Bake uncovered',
        ],
        correctIndex: 1,
        explanation:
          'Nār means fire/heat and hādi’a means calm or quiet — low simmer.',
      },
      {
        id: 'ar-q-2',
        prompt: 'Which spice shares its Arabic root with English "saffron"?',
        options: ['كمون (kammūn)', 'زعفران (za‘farān)', 'كزبرة (kuzbara)', 'ملح (milḥ)'],
        correctIndex: 1,
        explanation:
          'Za‘farān traveled through Medieval trade routes into Spanish azafrán and English saffron.',
      },
      {
        id: 'ar-q-3',
        prompt: 'What does "طازجة (ṭāzija)" mean when describing cilantro?',
        options: ['Dried', 'Fresh', 'Roasted', 'Salty'],
        correctIndex: 1,
        explanation: 'Ṭāzaj / ṭāzija means fresh.',
      },
      {
        id: 'ar-q-4',
        prompt: 'What is "زيت الزيتون (zayt az-zaytūn)"?',
        options: ['Preserved lemon', 'Olive oil', 'Vegetable broth', 'Clay pot'],
        correctIndex: 1,
        explanation:
          'Zayt means oil and az-zaytūn means the olives — olive oil.',
      },
    ],
    phrasebook: [
      {
        id: 'ar-p-1',
        native: 'بالصحة والهناء',
        romanized: 'Bi-ṣ-ṣiḥḥa wa al-hanā’',
        english: 'To your health and happiness (Enjoy your meal)',
        context: 'Warm hospitality blessing offered to guests.',
      },
      {
        id: 'ar-p-2',
        native: 'الطعام لذيذ جداً',
        romanized: 'Aṭ-ṭa‘ām ladhīdh jiddan',
        english: 'The food is truly delicious',
        context: 'Gracious compliment to your host.',
      },
      {
        id: 'ar-p-3',
        native: 'تفضلوا',
        romanized: 'Tafaḍḍalū',
        english: 'Please, help yourselves / welcome',
        context: 'Inviting everyone to gather around the tagine.',
      },
      {
        id: 'ar-p-4',
        native: 'تسلم إيديك',
        romanized: 'Tislam īdayk',
        english: 'Bless your hands (for cooking this)',
        context: 'Beloved Arabic compliment specifically thanking the cook.',
      },
    ],
  },
  ...MORE_RECIPE_LESSONS,
  ...THIRD_WAVE_LESSONS,
];
