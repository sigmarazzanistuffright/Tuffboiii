import { RecipeLesson } from '../types/curriculum';

export const THIRD_WAVE_LESSONS: RecipeLesson[] = [
  {
    id: 'portuguese',
    language: 'Portuguese',
    nativeLanguageName: 'Português',
    languageCode: 'pt-PT',
    region: 'Lisbon, Portugal',
    level: 'Intermediate',
    prepMinutes: 45,
    servingsBase: 6,
    imagePath: '/src/assets/images/recipe_portuguese_pastel_1796647752572.jpg',
    dishName: 'Lisbon Custard Tarts',
    nativeDishName: 'Pastéis de Nata',
    romanizedDishName: 'Pash-TAYSH duh NAH-tuh',
    summary:
      'Whisk velvety lemon-cinnamon egg custard into crisp laminated pastry cups while learning Portuguese nasal vowels and imperative verbs.',
    grammarFocus: 'Nasal diphthongs (ão, ães) & culinary diminutives (-inho)',
    ingredients: [
      {
        id: 'pt-ing-1',
        native: 'Massa folhada',
        romanized: 'MAH-suh foh-LYAH-duh',
        english: 'Crisp puff pastry sheet',
        amount: 320,
        unit: 'g',
      },
      {
        id: 'pt-ing-2',
        native: 'Gemas de ovo',
        romanized: 'ZHEH-muzh duh OH-voo',
        english: 'Egg yolks',
        amount: 6,
        unit: 'yolks',
      },
      {
        id: 'pt-ing-3',
        native: 'Natas frescas',
        romanized: 'NAH-tuzh',
        english: 'Heavy cream',
        amount: 250,
        unit: 'ml',
      },
      {
        id: 'pt-ing-4',
        native: 'Açúcar fino',
        romanized: 'uh-SOO-kar',
        english: 'Caster sugar',
        amount: 140,
        unit: 'g',
      },
      {
        id: 'pt-ing-5',
        native: 'Casca de limão',
        romanized: 'KASH-kuh duh lee-MOW',
        english: 'Fresh lemon zest strip',
        amount: 1,
        unit: 'strip',
      },
      {
        id: 'pt-ing-6',
        native: 'Pau de canela',
        romanized: 'pow duh kuh-NEH-luh',
        english: 'Cinnamon stick & dusting',
        amount: 1,
        unit: 'stick',
      },
    ],
    steps: [
      {
        id: 'pt-step-1',
        title: '01. Infuse milk with lemon and cinnamon',
        timerSeconds: 240,
        nativeInstruction:
          'Aqueça o leite com as natas, a casca de limão e o pau de canela em lume brando.',
        romanizedInstruction:
          'Uh-KEH-suh oo LAY-tuh kon uh casca duh lee-MOW.',
        englishInstruction:
          'Warm the milk and cream gently with lemon peel and cinnamon stick over low heat.',
        grammarTip:
          'Lume brando means "gentle flame" — the Portuguese equivalent of low simmer.',
        highlightedTerms: [
          {
            term: 'Aqueça',
            romanized: 'uh-KEH-suh',
            meaning: 'warm / heat',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'limão',
            romanized: 'lee-MOW',
            meaning: 'lemon',
            partOfSpeech: 'Noun (masc.)',
          },
          {
            term: 'lume brando',
            romanized: 'LOO-muh BRAN-doo',
            meaning: 'gentle low heat',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
      {
        id: 'pt-step-2',
        title: '02. Whisk silky egg custard',
        timerSeconds: 180,
        nativeInstruction:
          'Bata as gemas com o açúcar e incorpore o creme morno em fio até engrossar.',
        romanizedInstruction:
          'BAH-tuh uhzh ZHEH-muzh kon oo uh-SOO-kar.',
        englishInstruction:
          'Whisk the egg yolks with sugar and temper in the warm infused cream slowly until thickened.',
        grammarTip:
          'Em fio literally means "in a thread" — pouring steadily so the yolks stay silky without scrambling.',
        highlightedTerms: [
          {
            term: 'gemas',
            romanized: 'ZHEH-muzh',
            meaning: 'egg yolks',
            partOfSpeech: 'Noun (fem. pl.)',
          },
          {
            term: 'açúcar',
            romanized: 'uh-SOO-kar',
            meaning: 'sugar',
            partOfSpeech: 'Noun (masc.)',
          },
          {
            term: 'engrossar',
            romanized: 'en-groh-SAR',
            meaning: 'to thicken',
            partOfSpeech: 'Verb (infinitive)',
          },
        ],
      },
      {
        id: 'pt-step-3',
        title: '03. Press pastry spirals into tins',
        timerSeconds: 240,
        nativeInstruction:
          'Enrole a massa folhada, corte em rodelas e pressione nas formas com os polegares.',
        romanizedInstruction:
          'En-ROH-luh uh MAH-suh foh-LYAH-duh.',
        englishInstruction:
          'Roll the puff pastry into a tight log, slice coins, and press upward into tart tins with your thumbs.',
        grammarTip:
          'The digraph lh in folhada sounds like "ly" in million, creating flaky concentric rings.',
        highlightedTerms: [
          {
            term: 'massa folhada',
            romanized: 'MAH-suh foh-LYAH-duh',
            meaning: 'puff pastry',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'corte',
            romanized: 'KOR-tuh',
            meaning: 'slice / cut',
            partOfSpeech: 'Verb (imperative)',
          },
        ],
      },
      {
        id: 'pt-step-4',
        title: '04. Bake hot until blistered',
        timerSeconds: 720,
        nativeInstruction:
          'Encha as formas e asse em forno bem quente até caramelizar por cima.',
        romanizedInstruction:
          'EN-shuh uhzh FOR-muzh ee AH-suh em FOR-noo baym KEN-tuh.',
        englishInstruction:
          'Fill the pastry shells and bake in a blazing hot oven until blistered and deeply caramelized.',
        grammarTip:
          'Notice how Portuguese pluralizes pastel → pastéis!',
        highlightedTerms: [
          {
            term: 'forno bem quente',
            romanized: 'FOR-noo baym KEN-tuh',
            meaning: 'very hot oven',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'caramelizar',
            romanized: 'ka-ruh-meh-lee-ZAR',
            meaning: 'to caramelize',
            partOfSpeech: 'Verb (infinitive)',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'pt-v-1',
        native: 'Nata',
        romanized: 'NAH-tuh',
        english: 'sweet cream',
        partOfSpeech: 'Noun',
        exampleNative: 'Pastéis de nata quentinhos.',
        exampleEnglish: 'Warm little custard tarts.',
      },
      {
        id: 'pt-v-2',
        native: 'Gema',
        romanized: 'ZHEH-muh',
        english: 'egg yolk',
        partOfSpeech: 'Noun',
        exampleNative: 'Separar a gema da clara.',
        exampleEnglish: 'Separate the yolk from the white.',
      },
      {
        id: 'pt-v-3',
        native: 'Canela',
        romanized: 'kuh-NEH-luh',
        english: 'cinnamon',
        partOfSpeech: 'Noun',
        exampleNative: 'Polvilhar com canela em pó.',
        exampleEnglish: 'Dust with ground cinnamon.',
      },
      {
        id: 'pt-v-4',
        native: 'Limão',
        romanized: 'lee-MOW',
        english: 'lemon',
        partOfSpeech: 'Noun',
        exampleNative: 'A casca de limão perfuma o creme.',
        exampleEnglish: 'Lemon zest perfumes the custard.',
      },
      {
        id: 'pt-v-5',
        native: 'Massa folhada',
        romanized: 'MAH-suh foh-LYAH-duh',
        english: 'puff pastry',
        partOfSpeech: 'Noun',
        exampleNative: 'Massa bem estaladiça.',
        exampleEnglish: 'Very crisp pastry.',
      },
      {
        id: 'pt-v-6',
        native: 'Forno',
        romanized: 'FOR-noo',
        english: 'oven',
        partOfSpeech: 'Noun',
        exampleNative: 'Pré-aquecer o forno.',
        exampleEnglish: 'Preheat the oven.',
      },
    ],
    quiz: [
      {
        id: 'pt-q-1',
        prompt: 'What does "lume brando" mean in a Portuguese recipe?',
        nativeCue: 'lume brando',
        options: ['High broiler', 'Gentle low heat', 'Ice bath', 'Boiling point'],
        correctIndex: 1,
        explanation: 'Lume is flame/heat and brando means mild or gentle.',
      },
      {
        id: 'pt-q-2',
        prompt: 'Which ingredient is "canela"?',
        options: ['Vanilla', 'Nutmeg', 'Cinnamon', 'Sugar'],
        correctIndex: 2,
        explanation: 'Canela is cinnamon, dusted generously over warm pastéis.',
      },
      {
        id: 'pt-q-3',
        prompt: 'What are "gemas de ovo"?',
        options: ['Egg whites', 'Egg yolks', 'Whole eggs', 'Pastry shells'],
        correctIndex: 1,
        explanation: 'Gema means yolk; clara means egg white.',
      },
      {
        id: 'pt-q-4',
        prompt: 'What does "massa folhada" refer to?',
        options: ['Custard cream', 'Puff pastry', 'Lemon peel', 'Coffee'],
        correctIndex: 1,
        explanation: 'Folhada means layered like leaves (folhas) — puff pastry.',
      },
    ],
    phrasebook: [
      {
        id: 'pt-p-1',
        native: 'Bom apetite!',
        romanized: 'Bohm uh-puh-TEE-tuh!',
        english: 'Enjoy your meal!',
        context: 'Warm table greeting across the Lusophone world.',
      },
      {
        id: 'pt-p-2',
        native: 'Está delicioso!',
        romanized: 'Sh-TAH duh-lee-see-OH-zoo!',
        english: 'It is delicious!',
        context: 'Complimenting pastry or dinner.',
      },
      {
        id: 'pt-p-3',
        native: 'Dois pastéis de nata e uma bica, por favor.',
        romanized: 'Doysh pash-TAYSH duh NAH-tuh...',
        english: 'Two custard tarts and an espresso, please.',
        context: 'Classic Lisbon café order.',
      },
      {
        id: 'pt-p-4',
        native: 'Acabado de sair do forno',
        romanized: 'Uh-kuh-BAH-doo duh suh-EER doo FOR-noo',
        english: 'Fresh out of the oven',
        context: 'Bakery counter sign.',
      },
    ],
  },
  {
    id: 'turkish',
    language: 'Turkish',
    nativeLanguageName: 'Türkçe',
    languageCode: 'tr-TR',
    region: 'Istanbul, Turkey',
    level: 'Beginner',
    prepMinutes: 20,
    servingsBase: 2,
    imagePath: '/src/assets/images/recipe_turkish_menemen_1796647753288.jpg',
    dishName: 'Copper-Pan Menemen',
    nativeDishName: 'Domatesli Biberli Menemen',
    romanizedDishName: 'Doh-mah-tes-lee Bee-ber-lee Meh-neh-men',
    summary:
      'Simmer sweet tomatoes and green peppers in butter before folding in soft eggs and Aleppo chili while learning Turkish vowel harmony and suffixes.',
    grammarFocus: 'Turkish vowel harmony & suffixation (-li / -siz)',
    ingredients: [
      {
        id: 'tr-ing-1',
        native: 'Olgun domates',
        romanized: 'ol-goon doh-mah-tes',
        english: 'Ripe vine tomatoes, diced',
        amount: 350,
        unit: 'g',
      },
      {
        id: 'tr-ing-2',
        native: 'Yeşil sivri biber',
        romanized: 'yeh-shil seev-ree bee-ber',
        english: 'Sweet green horn peppers',
        amount: 2,
        unit: 'peppers',
      },
      {
        id: 'tr-ing-3',
        native: 'Taze yumurta',
        romanized: 'tah-zeh yoo-moor-tah',
        english: 'Farm-fresh eggs',
        amount: 4,
        unit: 'whole',
      },
      {
        id: 'tr-ing-4',
        native: 'Tereyağı',
        romanized: 'teh-reh-yah-uh',
        english: 'Cultured butter',
        amount: 30,
        unit: 'g',
      },
      {
        id: 'tr-ing-5',
        native: 'Pul biber',
        romanized: 'pool bee-ber',
        english: 'Aleppo red chili flakes',
        amount: 1,
        unit: 'tsp',
      },
      {
        id: 'tr-ing-6',
        native: 'Taze maydanoz',
        romanized: 'may-dah-noz',
        english: 'Flat-leaf parsley',
        amount: 15,
        unit: 'g',
      },
    ],
    steps: [
      {
        id: 'tr-step-1',
        title: '01. Soften peppers in butter',
        timerSeconds: 240,
        nativeInstruction:
          'Tereyağını bakır tavada eritin ve doğranmış yeşil biberleri yumuşayana kadar soteleyin.',
        romanizedInstruction:
          'Teh-reh-yah-uh-nuh bah-kuhr tah-vah-dah eh-ree-tin.',
        englishInstruction:
          'Melt butter in a copper skillet and sauté sliced green peppers until softened and blistered.',
        grammarTip:
          'Notice ğ (yumuşak g) in tereyağı: silent itself, it lengthens the preceding vowel smoothly.',
        highlightedTerms: [
          {
            term: 'Tereyağı',
            romanized: 'teh-reh-yah-uh',
            meaning: 'butter',
            partOfSpeech: 'Noun',
          },
          {
            term: 'biber',
            romanized: 'bee-ber',
            meaning: 'pepper',
            partOfSpeech: 'Noun',
          },
          {
            term: 'soteleyin',
            romanized: 'soh-teh-leh-yin',
            meaning: 'please sauté',
            partOfSpeech: 'Verb (polite imp.)',
          },
        ],
      },
      {
        id: 'tr-step-2',
        title: '02. Reduce tomatoes into rich sauce',
        timerSeconds: 360,
        nativeInstruction:
          'Domatesleri ekleyin ve suyunu hafifçe çekene kadar kısık ateşte pişirin.',
        romanizedInstruction:
          'Doh-mah-tes-leh-ree ek-leh-yin veh soo-yoo-noo cheh-keh-neh kah-dar.',
        englishInstruction:
          'Add the diced tomatoes and simmer over low heat until the juices thicken into a lush sauce.',
        grammarTip:
          'Kısık ateşte means "on a low/turned-down flame" — crucial for sweet, jammy tomatoes.',
        highlightedTerms: [
          {
            term: 'ekleyin',
            romanized: 'ek-leh-yin',
            meaning: 'please add',
            partOfSpeech: 'Verb (polite imp.)',
          },
          {
            term: 'kısık ateşte',
            romanized: 'kuh-suhk ah-tesh-teh',
            meaning: 'over low heat',
            partOfSpeech: 'Locative phrase',
          },
          {
            term: 'pişirin',
            romanized: 'pee-shee-rin',
            meaning: 'please cook',
            partOfSpeech: 'Verb (polite imp.)',
          },
        ],
      },
      {
        id: 'tr-step-3',
        title: '03. Fold in eggs gently',
        timerSeconds: 120,
        nativeInstruction:
          'Yumurtaları tavaya kırın ve çok kurutmadan nazikçe karıştırın.',
        romanizedInstruction:
          'Yoo-moor-tah-lah-ruh tah-vah-yah kuh-ruhn veh nah-zik-cheh kah-ruhsh-tuh-ruhn.',
        englishInstruction:
          'Crack the eggs into the pan and fold gently just until creamy curds form without overcooking.',
        grammarTip:
          'The undotted ı in karıştırın sounds like the "uh" in "open" — distinct from dotted i!',
        highlightedTerms: [
          {
            term: 'Yumurtaları',
            romanized: 'yoo-moor-tah-lah-ruh',
            meaning: 'the eggs',
            partOfSpeech: 'Noun (pl. acc.)',
          },
          {
            term: 'karıştırın',
            romanized: 'kah-ruhsh-tuh-ruhn',
            meaning: 'please stir',
            partOfSpeech: 'Verb (polite imp.)',
          },
        ],
      },
      {
        id: 'tr-step-4',
        title: '04. Finish with chili flakes and bread',
        timerSeconds: 60,
        nativeInstruction:
          'Üzerine pul biber ile maydanoz serpin ve sıcak simitle servis edin.',
        romanizedInstruction:
          'Ü-zeh-ree-neh pool bee-ber ser-pin veh suh-jahk see-mit-leh ser-vees eh-din.',
        englishInstruction:
          'Scatter chili flakes and fresh parsley on top and serve immediately with warm sesame simit.',
        grammarTip:
          'Notice -le / -la attached to simit (simit-le) means "with simit"!',
        highlightedTerms: [
          {
            term: 'pul biber',
            romanized: 'pool bee-ber',
            meaning: 'chili flakes',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'sıcak',
            romanized: 'suh-jahk',
            meaning: 'hot / warm',
            partOfSpeech: 'Adjective',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'tr-v-1',
        native: 'Yumurta',
        romanized: 'yoo-moor-tah',
        english: 'egg',
        partOfSpeech: 'Noun',
        exampleNative: 'Taze köy yumurtası.',
        exampleEnglish: 'Fresh village egg.',
      },
      {
        id: 'tr-v-2',
        native: 'Domates',
        romanized: 'doh-mah-tes',
        english: 'tomato',
        partOfSpeech: 'Noun',
        exampleNative: 'Domatesleri küp doğrayın.',
        exampleEnglish: 'Dice the tomatoes into cubes.',
      },
      {
        id: 'tr-v-3',
        native: 'Tereyağı',
        romanized: 'teh-reh-yah-uh',
        english: 'butter',
        partOfSpeech: 'Noun',
        exampleNative: 'Tavada tereyağı eritin.',
        exampleEnglish: 'Melt butter in the pan.',
      },
      {
        id: 'tr-v-4',
        native: 'Karıştırmak',
        romanized: 'kah-ruhsh-tuhr-mahk',
        english: 'to stir / mix',
        partOfSpeech: 'Verb',
        exampleNative: 'Yavaşça karıştırın.',
        exampleEnglish: 'Stir slowly.',
      },
      {
        id: 'tr-v-5',
        native: 'Sıcak',
        romanized: 'suh-jahk',
        english: 'warm / hot',
        partOfSpeech: 'Adjective',
        exampleNative: 'Sıcak ekmekle yiyin.',
        exampleEnglish: 'Eat with warm bread.',
      },
      {
        id: 'tr-v-6',
        native: 'Ekmek',
        romanized: 'ek-mek',
        english: 'bread',
        partOfSpeech: 'Noun',
        exampleNative: 'Çıtır çıtır taze ekmek.',
        exampleEnglish: 'Crispy fresh bread.',
      },
    ],
    quiz: [
      {
        id: 'tr-q-1',
        prompt: 'What is "yumurta" in Turkish?',
        nativeCue: 'Taze yumurta',
        options: ['Butter', 'Tomato', 'Egg', 'Pepper'],
        correctIndex: 2,
        explanation: 'Yumurta is egg; tereyağı is butter.',
      },
      {
        id: 'tr-q-2',
        prompt: 'What does "kısık ateşte" direct you to do?',
        options: [
          'Cook on low heat',
          'Serve cold',
          'Stir rapidly',
          'Add extra salt',
        ],
        correctIndex: 0,
        explanation: 'Kısık means turned down/low and ateş means fire.',
      },
      {
        id: 'tr-q-3',
        prompt: 'Which seasoning is "pul biber"?',
        options: ['Black pepper', 'Crushed red chili flakes', 'Sumac', 'Cumin'],
        correctIndex: 1,
        explanation: 'Pul means flake and biber means pepper.',
      },
      {
        id: 'tr-q-4',
        prompt: 'What does the suffix "-le" in "simitle" mean?',
        options: ['Without simit', 'With simit', 'Inside simit', 'Hot simit'],
        correctIndex: 1,
        explanation: 'Suffix -le / -la means "with" following vowel harmony.',
      },
    ],
    phrasebook: [
      {
        id: 'tr-p-1',
        native: 'Afiyet olsun!',
        romanized: 'Ah-fee-yet ol-soon!',
        english: 'Enjoy your meal! (May it bring health)',
        context: 'Said before, during, and after meals in Turkey.',
      },
      {
        id: 'tr-p-2',
        native: 'Ellerinize sağlık!',
        romanized: 'El-leh-ree-nee-zeh sah-luhk!',
        english: 'Health to your hands! (Compliments to the cook)',
        context: 'Warmest way to thank someone who cooked.',
      },
      {
        id: 'tr-p-3',
        native: 'Bir çay alabilir miyim?',
        romanized: 'Beer chy ah-lah-bee-leer mee-yim?',
        english: 'May I have a cup of tea?',
        context: 'Essential morning café phrase alongside menemen.',
      },
      {
        id: 'tr-p-4',
        native: 'Çok lezzetli!',
        romanized: 'Chok lez-zet-lee!',
        english: 'Very flavorful and delicious!',
        context: 'Praise for a memorable dish.',
      },
    ],
  },
  {
    id: 'vietnamese',
    language: 'Vietnamese',
    nativeLanguageName: 'Tiếng Việt',
    languageCode: 'vi-VN',
    region: 'Hanoi, Vietnam',
    level: 'Intermediate',
    prepMinutes: 40,
    servingsBase: 2,
    imagePath: '/src/assets/images/recipe_vietnamese_pho_1796647752520.jpg',
    dishName: 'Hanoi Star-Anise Phở',
    nativeDishName: 'Phở Thơm Hoa Hồi',
    romanizedDishName: 'Fuh Tuhm Hwah Hoy',
    summary:
      'Toast star anise, charred ginger, and onion to build a crystal-clear aromatic broth over flat rice noodles while learning Vietnamese tone marks.',
    grammarFocus: '6 Vietnamese tone diacritics & classifier words (tô / bát)',
    ingredients: [
      {
        id: 'vi-ing-1',
        native: 'Bánh phở tươi',
        romanized: 'banh fuh too-oy',
        english: 'Flat rice noodles',
        amount: 240,
        unit: 'g',
      },
      {
        id: 'vi-ing-2',
        native: 'Hoa hồi và quế',
        romanized: 'hwah hoy vah kweh',
        english: 'Star anise & cinnamon bark',
        amount: 2,
        unit: 'stars',
      },
      {
        id: 'vi-ing-3',
        native: 'Gừng nướng',
        romanized: 'gung noo-ong',
        english: 'Charred fresh ginger',
        amount: 35,
        unit: 'g',
      },
      {
        id: 'vi-ing-4',
        native: 'Nước dùng đậm đà',
        romanized: 'noo-ok yoong',
        english: 'Simmered aromatic broth',
        amount: 850,
        unit: 'ml',
      },
      {
        id: 'vi-ing-5',
        native: 'Húng quế và ngò gai',
        romanized: 'hoong kweh',
        english: 'Thai basil & cilantro',
        amount: 30,
        unit: 'g',
      },
      {
        id: 'vi-ing-6',
        native: 'Chanh tươi',
        romanized: 'chanh too-oy',
        english: 'Fresh lime wedges',
        amount: 1,
        unit: 'lime',
      },
    ],
    steps: [
      {
        id: 'vi-step-1',
        title: '01. Char ginger and spices',
        timerSeconds: 180,
        nativeInstruction:
          'Nướng gừng và hành tây cho thơm, rồi rang hoa hồi trên chảo khô.',
        romanizedInstruction:
          'Noo-ong gung vah hanh tay choh tuhm, roy rang hwah hoy.',
        englishInstruction:
          'Char the ginger and onion until smoky, then dry-toast the star anise in a warm skillet.',
        grammarTip:
          'Notice how Vietnamese verbs carry no conjugation for tense — time words like rồi ("then") sequence the recipe.',
        highlightedTerms: [
          {
            term: 'Nướng',
            romanized: 'noo-ong',
            meaning: 'char / roast',
            partOfSpeech: 'Verb',
          },
          {
            term: 'gừng',
            romanized: 'gung',
            meaning: 'ginger',
            partOfSpeech: 'Noun',
          },
          {
            term: 'hoa hồi',
            romanized: 'hwah hoy',
            meaning: 'star anise',
            partOfSpeech: 'Noun',
          },
        ],
      },
      {
        id: 'vi-step-2',
        title: '02. Simmer clear spiced broth',
        timerSeconds: 900,
        nativeInstruction:
          'Ninh nước dùng với lửa nhỏ để giữ nước trong và ngọt thanh.',
        romanizedInstruction:
          'Ninh noo-ok yoong voy loo-ah nyoh deh yoo noo-ok trong.',
        englishInstruction:
          'Simmer the broth gently over low flame so the soup stays crystal clear and naturally sweet.',
        grammarTip:
          'Ngọt thanh means "clean, delicate sweetness" — prized in northern Vietnamese broth.',
        highlightedTerms: [
          {
            term: 'lửa nhỏ',
            romanized: 'loo-ah nyoh',
            meaning: 'low flame',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'nước trong',
            romanized: 'noo-ok trong',
            meaning: 'clear broth',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
      {
        id: 'vi-step-3',
        title: '03. Blanch flat rice noodles',
        timerSeconds: 60,
        nativeInstruction:
          'Trụng bánh phở qua nước sôi vài giây rồi cho vào tô.',
        romanizedInstruction:
          'Troong banh fuh kwah noo-ok soy vai yay roy choh vao toh.',
        englishInstruction:
          'Blanch the flat rice noodles in boiling water for a few seconds and transfer to warmed bowls.',
        grammarTip:
          'Tô (southern) and bát (northern) are the words for a soup bowl.',
        highlightedTerms: [
          {
            term: 'Trụng',
            romanized: 'troong',
            meaning: 'blanch briefly',
            partOfSpeech: 'Verb',
          },
          {
            term: 'nước sôi',
            romanized: 'noo-ok soy',
            meaning: 'boiling water',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
      {
        id: 'vi-step-4',
        title: '04. Ladle hot broth and fresh herbs',
        timerSeconds: 60,
        nativeInstruction:
          'Chan nước dùng nóng hổi lên phở, thêm rau thơm và vắt chanh.',
        romanizedInstruction:
          'Chan noo-ok yoong nong hoy len fuh, tem rao tuhm.',
        englishInstruction:
          'Ladle piping hot broth over the noodles, top with fresh herbs, and squeeze fresh lime.',
        grammarTip:
          'Rau thơm literally means "fragrant greens" — the collective name for herb platters!',
        highlightedTerms: [
          {
            term: 'nóng hổi',
            romanized: 'nong hoy',
            meaning: 'steaming hot',
            partOfSpeech: 'Adjective',
          },
          {
            term: 'rau thơm',
            romanized: 'rao tuhm',
            meaning: 'fragrant herbs',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'vi-v-1',
        native: 'Phở',
        romanized: 'fuh',
        english: 'rice noodle soup',
        partOfSpeech: 'Noun',
        exampleNative: 'Một tô phở nóng hổi.',
        exampleEnglish: 'One steaming bowl of phở.',
      },
      {
        id: 'vi-v-2',
        native: 'Gừng',
        romanized: 'gung',
        english: 'ginger',
        partOfSpeech: 'Noun',
        exampleNative: 'Gừng nướng rất thơm.',
        exampleEnglish: 'Charred ginger is very fragrant.',
      },
      {
        id: 'vi-v-3',
        native: 'Nước dùng',
        romanized: 'noo-ok yoong',
        english: 'cooking stock / broth',
        partOfSpeech: 'Noun',
        exampleNative: 'Nước dùng ngọt thanh.',
        exampleEnglish: 'Clean, savory broth.',
      },
      {
        id: 'vi-v-4',
        native: 'Rau thơm',
        romanized: 'rao tuhm',
        english: 'fresh herbs',
        partOfSpeech: 'Noun',
        exampleNative: 'Ăn kèm với rau thơm.',
        exampleEnglish: 'Eat alongside fresh herbs.',
      },
      {
        id: 'vi-v-5',
        native: 'Chanh',
        romanized: 'chanh',
        english: 'lime',
        partOfSpeech: 'Noun',
        exampleNative: 'Vắt thêm chút chanh.',
        exampleEnglish: 'Squeeze a bit more lime.',
      },
      {
        id: 'vi-v-6',
        native: 'Ngon',
        romanized: 'ngon',
        english: 'delicious',
        partOfSpeech: 'Adjective',
        exampleNative: 'Món này rất ngon!',
        exampleEnglish: 'This dish is very delicious!',
      },
    ],
    quiz: [
      {
        id: 'vi-q-1',
        prompt: 'What does "rau thơm" refer to on a Vietnamese table?',
        nativeCue: 'rau thơm',
        options: [
          'Chili oil',
          'Fragrant fresh herbs',
          'Rice noodles',
          'Star anise',
        ],
        correctIndex: 1,
        explanation: 'Rau means greens and thơm means fragrant.',
      },
      {
        id: 'vi-q-2',
        prompt: 'What does "lửa nhỏ" instruct you to use?',
        options: ['Low heat', 'Boiling water', 'Cold rinse', 'Charcoal grill'],
        correctIndex: 0,
        explanation: 'Lửa is fire/heat and nhỏ means small/low.',
      },
      {
        id: 'vi-q-3',
        prompt: 'Which aromatic is "hoa hồi"?',
        options: ['Ginger', 'Star anise', 'Cinnamon', 'Lime leaf'],
        correctIndex: 1,
        explanation: 'Hoa hồi is star anise, essential to phở broth.',
      },
      {
        id: 'vi-q-4',
        prompt: 'What does "nóng hổi" describe?',
        options: ['Icy cold', 'Steaming hot', 'Very sour', 'Crunchy'],
        correctIndex: 1,
        explanation: 'Nóng hổi describes food served piping, steaming hot.',
      },
    ],
    phrasebook: [
      {
        id: 'vi-p-1',
        native: 'Chúc ngon miệng!',
        romanized: 'Chook ngon mee-eng!',
        english: 'Enjoy your meal!',
        context: 'Polite wish before dining.',
      },
      {
        id: 'vi-p-2',
        native: 'Ngon quá!',
        romanized: 'Ngon kwah!',
        english: 'So delicious!',
        context: 'Spontaneous compliment.',
      },
      {
        id: 'vi-p-3',
        native: 'Cho tôi một tô phở, làm ơn.',
        romanized: 'Choh toy mot toh fuh...',
        english: 'One bowl of phở for me, please.',
        context: 'Ordering at a phở shop.',
      },
      {
        id: 'vi-p-4',
        native: 'Cảm ơn nhiều!',
        romanized: 'Kahm uhn nyoo!',
        english: 'Thank you very much!',
        context: 'Warm gratitude.',
      },
    ],
  },
  {
    id: 'hebrew',
    language: 'Hebrew',
    nativeLanguageName: 'עברית',
    languageCode: 'he-IL',
    region: 'Tel Aviv, Israel',
    level: 'Intermediate',
    prepMinutes: 25,
    servingsBase: 2,
    imagePath: '/src/assets/images/recipe_hebrew_shakshuka_1796647752710.jpg',
    dishName: 'Spiced Skillet Shakshuka',
    nativeDishName: 'שקשוקה עגבניות ופלפלים',
    romanizedDishName: 'Shak-shoo-kah Ag-vah-nee-yot oo-Pil-pe-lim',
    summary:
      'Poach eggs inside a smoky cumin-scented tomato and pepper sauce topped with feta while practicing right-to-left Hebrew Alef-Bet letters.',
    grammarFocus: 'Right-to-left Hebrew roots & plural endings (-ים / -ות)',
    ingredients: [
      {
        id: 'he-ing-1',
        native: 'עגבניות בשלות',
        romanized: 'ag-vah-nee-yot',
        english: 'Ripe chopped tomatoes',
        amount: 450,
        unit: 'g',
      },
      {
        id: 'he-ing-2',
        native: 'פלפל אדום',
        romanized: 'pil-pel ah-dom',
        english: 'Sweet red bell pepper',
        amount: 1,
        unit: 'whole',
      },
      {
        id: 'he-ing-3',
        native: 'ביצים טריות',
        romanized: 'bay-tseem treh-yot',
        english: 'Fresh eggs',
        amount: 4,
        unit: 'whole',
      },
      {
        id: 'he-ing-4',
        native: 'שיני שום',
        romanized: 'shee-ney shoom',
        english: 'Garlic cloves, sliced',
        amount: 3,
        unit: 'cloves',
      },
      {
        id: 'he-ing-5',
        native: 'כמון ופפריקה',
        romanized: 'ka-moon oo-pah-pree-kah',
        english: 'Ground cumin & paprika',
        amount: 2,
        unit: 'tsp',
      },
      {
        id: 'he-ing-6',
        native: 'גבינת פטה וכוסברה',
        romanized: 'gvee-nat fe-tah',
        english: 'Crumbled feta & cilantro',
        amount: 50,
        unit: 'g',
      },
    ],
    steps: [
      {
        id: 'he-step-1',
        title: '01. Sauté pepper and garlic',
        timerSeconds: 240,
        nativeInstruction:
          'מטגנים פלפל אדום ושום בשמן זית עד שהם מתרככים.',
        romanizedInstruction:
          'Meh-tah-gneem pil-pel ah-dom veh-shoom beh-sheh-men za-yit.',
        englishInstruction:
          'Sauté the red bell pepper and garlic in olive oil until softened and fragrant.',
        grammarTip:
          'Modern Hebrew recipes often use the present plural (מטגנים, "we fry") as friendly instructions.',
        highlightedTerms: [
          {
            term: 'פלפל אדום',
            romanized: 'pil-pel ah-dom',
            meaning: 'red bell pepper',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'שמן זית',
            romanized: 'sheh-men za-yit',
            meaning: 'olive oil',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
      {
        id: 'he-step-2',
        title: '02. Simmer spiced tomato base',
        timerSeconds: 480,
        nativeInstruction:
          'מוסיפים עגבניות, כמון ופפריקה ומבשלים על אש נמוכה.',
        romanizedInstruction:
          'Mo-see-feem ag-vah-nee-yot, ka-moon oo-meh-vahsh-leem al esh neh-moo-khah.',
        englishInstruction:
          'Add tomatoes, cumin, and paprika and simmer gently over low heat until thick.',
        grammarTip:
          'Al esh neh-moo-khah literally means "on a low fire".',
        highlightedTerms: [
          {
            term: 'עגבניות',
            romanized: 'ag-vah-nee-yot',
            meaning: 'tomatoes',
            partOfSpeech: 'Noun (fem. pl.)',
          },
          {
            term: 'אש נמוכה',
            romanized: 'esh neh-moo-khah',
            meaning: 'low heat',
            partOfSpeech: 'Noun phrase',
          },
        ],
      },
      {
        id: 'he-step-3',
        title: '03. Make wells and poach eggs',
        timerSeconds: 300,
        nativeInstruction:
          'יוצרים גומות ברוטב, שוברים לתוכן ביצים ומכסים במכסה.',
        romanizedInstruction:
          'Yo-tsreem goo-mot bah-ro-tev, shov-reem bay-tseem.',
        englishInstruction:
          'Press small wells into the sauce, crack in the eggs, and cover until the whites set.',
        grammarTip:
          'Notice how ב (be-, "in") attaches directly onto the noun: ברוטב (bah-ro-tev, "in the sauce").',
        highlightedTerms: [
          {
            term: 'רוטב',
            romanized: 'ro-tev',
            meaning: 'sauce',
            partOfSpeech: 'Noun (masc.)',
          },
          {
            term: 'ביצים',
            romanized: 'bay-tseem',
            meaning: 'eggs',
            partOfSpeech: 'Noun (pl.)',
          },
        ],
      },
      {
        id: 'he-step-4',
        title: '04. Top with feta and serve hot',
        timerSeconds: 60,
        nativeInstruction:
          'מפזרים גבינת פטה וכוסברה טרייה ומגישים חם עם לחם.',
        romanizedInstruction:
          'Meh-fahz-reem gvee-nat fe-tah veh-koos-bah-rah treh-yah.',
        englishInstruction:
          'Scatter crumbled feta and fresh cilantro over the skillet and serve warm with crusty bread.',
        grammarTip:
          'גבינת פטה uses the construct state (גבינה → גבינת, "cheese of feta").',
        highlightedTerms: [
          {
            term: 'כוסברה',
            romanized: 'koos-bah-rah',
            meaning: 'cilantro',
            partOfSpeech: 'Noun (fem.)',
          },
          {
            term: 'לחם',
            romanized: 'leh-khem',
            meaning: 'bread',
            partOfSpeech: 'Noun (masc.)',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'he-v-1',
        native: 'עגבנייה',
        romanized: 'ag-vah-nee-yah',
        english: 'tomato',
        partOfSpeech: 'Noun',
        exampleNative: 'עגבניות אדומות ובשלות.',
        exampleEnglish: 'Red, ripe tomatoes.',
      },
      {
        id: 'he-v-2',
        native: 'ביצה',
        romanized: 'bay-tsah',
        english: 'egg',
        partOfSpeech: 'Noun',
        exampleNative: 'ארבע ביצים טריות.',
        exampleEnglish: 'Four fresh eggs.',
      },
      {
        id: 'he-v-3',
        native: 'שמן זית',
        romanized: 'sheh-men za-yit',
        english: 'olive oil',
        partOfSpeech: 'Noun',
        exampleNative: 'מחממים שמן זית במחבת.',
        exampleEnglish: 'Warm olive oil in the skillet.',
      },
      {
        id: 'he-v-4',
        native: 'שום',
        romanized: 'shoom',
        english: 'garlic',
        partOfSpeech: 'Noun',
        exampleNative: 'שתי שיני שום.',
        exampleEnglish: 'Two cloves of garlic.',
      },
      {
        id: 'he-v-5',
        native: 'לחם',
        romanized: 'leh-khem',
        english: 'bread',
        partOfSpeech: 'Noun',
        exampleNative: 'טובלים לחם ברוטב.',
        exampleEnglish: 'Dipping bread into the sauce.',
      },
      {
        id: 'he-v-6',
        native: 'טעים',
        romanized: 'tah-eem',
        english: 'delicious',
        partOfSpeech: 'Adjective',
        exampleNative: 'השקשוקה ממש טעימה!',
        exampleEnglish: 'The shakshuka is really delicious!',
      },
    ],
    quiz: [
      {
        id: 'he-q-1',
        prompt: 'What is "לחם (leh-khem)"?',
        nativeCue: 'עם לחם',
        options: ['Bread', 'Cheese', 'Garlic', 'Tomato'],
        correctIndex: 0,
        explanation: 'Leh-khem is bread — essential for scooping shakshuka.',
      },
      {
        id: 'he-q-2',
        prompt: 'What does "אש נמוכה (esh neh-moo-khah)" mean?',
        options: ['High heat', 'Low heat', 'Warm oven', 'Cold water'],
        correctIndex: 1,
        explanation: 'Esh means fire/heat and neh-moo-khah means low.',
      },
      {
        id: 'he-q-3',
        prompt: 'Which ingredient is "ביצים (bay-tseem)"?',
        options: ['Olives', 'Eggs', 'Peppers', 'Onions'],
        correctIndex: 1,
        explanation: 'Bay-tsah is egg; bay-tseem is eggs.',
      },
      {
        id: 'he-q-4',
        prompt: 'What does "שמן זית (sheh-men za-yit)" mean?',
        options: ['Olive oil', 'Tomato sauce', 'Fresh cilantro', 'Cumin'],
        correctIndex: 0,
        explanation: 'Sheh-men is oil and za-yit is olive.',
      },
    ],
    phrasebook: [
      {
        id: 'he-p-1',
        native: 'בתיאבון!',
        romanized: 'Beh-teh-ah-von!',
        english: 'Bon appétit! (With appetite!)',
        context: 'Said warmly before eating.',
      },
      {
        id: 'he-p-2',
        native: 'טעים מאוד!',
        romanized: 'Tah-eem meh-od!',
        english: 'Very delicious!',
        context: 'Everyday praise for great food.',
      },
      {
        id: 'he-p-3',
        native: 'אפשר עוד לחם, בבקשה?',
        romanized: 'Ef-shar od leh-khem, beh-vah-kah-shah?',
        english: 'May I have more bread, please?',
        context: 'Polite café or home request.',
      },
      {
        id: 'he-p-4',
        native: 'תודה רבה על הארוחה!',
        romanized: 'Toh-dah rah-bah al ha-ah-roo-khah!',
        english: 'Thank you very much for the meal!',
        context: 'Gracious thanks to the host.',
      },
    ],
  },
  {
    id: 'persian',
    language: 'Persian',
    nativeLanguageName: 'فارسی',
    languageCode: 'fa-IR',
    region: 'Shiraz, Iran',
    level: 'Intermediate',
    prepMinutes: 55,
    servingsBase: 4,
    imagePath: '/src/assets/images/recipe_persian_tahdig_1796647753317.jpg',
    dishName: 'Saffron Tahdig & Barberry Rice',
    nativeDishName: 'ته‌دیگ زعفرانی با زرشک',
    romanizedDishName: 'Tah-deeg-eh Za‘ferāni bā Zereshk',
    summary:
      'Steam fluffy basmati rice over a golden saffron crust studded with tart ruby barberries and pistachios while learning Persian letters (پ، چ، ژ، گ).',
    grammarFocus: 'Ezāfe connector (-e) & Persian-specific consonants',
    ingredients: [
      {
        id: 'fa-ing-1',
        native: 'برنج باسماتی',
        romanized: 'berenj',
        english: 'Aged long-grain basmati rice',
        amount: 350,
        unit: 'g',
      },
      {
        id: 'fa-ing-2',
        native: 'زعفران دم‌کرده',
        romanized: 'za‘ferān',
        english: 'Bloomed saffron infusion',
        amount: 45,
        unit: 'ml',
      },
      {
        id: 'fa-ing-3',
        native: 'زرشک قرمز',
        romanized: 'zereshk',
        english: 'Tart ruby barberries',
        amount: 50,
        unit: 'g',
      },
      {
        id: 'fa-ing-4',
        native: 'خلال پسته',
        romanized: 'khelāl-e pesteh',
        english: 'Slivered green pistachios',
        amount: 35,
        unit: 'g',
      },
      {
        id: 'fa-ing-5',
        native: 'ماست و کره',
        romanized: 'māst va kareh',
        english: 'Plain yogurt & butter',
        amount: 60,
        unit: 'g',
      },
      {
        id: 'fa-ing-6',
        native: 'شوید تازه',
        romanized: 'shevid tāzeh',
        english: 'Fresh chopped dill',
        amount: 20,
        unit: 'g',
      },
    ],
    steps: [
      {
        id: 'fa-step-1',
        title: '01. Parboil fragrant basmati rice',
        timerSeconds: 360,
        nativeInstruction:
          'برنج خیس‌خورده را در آب جوش با نمک نیم‌پز کنید و آبکش نمایید.',
        romanizedInstruction:
          'Berenj rā dar āb-e joosh nīm-paz konīd va ābkesh namāyīd.',
        englishInstruction:
          'Parboil the soaked rice in salted boiling water until al dente, then drain in a colander.',
        grammarTip:
          'Notice the letter پ (p) in نیم‌پز (nīm-paz, "half-cooked") — one of four Persian letters not in Arabic!',
        highlightedTerms: [
          {
            term: 'برنج',
            romanized: 'berenj',
            meaning: 'rice',
            partOfSpeech: 'Noun',
          },
          {
            term: 'آب جوش',
            romanized: 'āb-e joosh',
            meaning: 'boiling water',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'آبکش',
            romanized: 'ābkesh',
            meaning: 'colander / drain',
            partOfSpeech: 'Noun / Verb',
          },
        ],
      },
      {
        id: 'fa-step-2',
        title: '02. Layer saffron crust base',
        timerSeconds: 180,
        nativeInstruction:
          'ته‌قابلمه را با کره، زعفران و ماست بپوشانید تا ته‌دیگ طلایی شود.',
        romanizedInstruction:
          'Tah-e qāblameh rā bā kareh, za‘ferān va māst bepooshānīd.',
        englishInstruction:
          'Coat the bottom of the pot with butter, bloomed saffron, and yogurt to build the crispy tahdig base.',
        grammarTip:
          'Tah (ته = bottom) + dīg (دیگ = pot) literally builds the beloved word Tahdig!',
        highlightedTerms: [
          {
            term: 'کره',
            romanized: 'kareh',
            meaning: 'butter',
            partOfSpeech: 'Noun',
          },
          {
            term: 'ته‌دیگ',
            romanized: 'tah-dīg',
            meaning: 'crispy bottom-of-pot rice',
            partOfSpeech: 'Noun',
          },
          {
            term: 'طلایی',
            romanized: 'talāyī',
            meaning: 'golden',
            partOfSpeech: 'Adjective',
          },
        ],
      },
      {
        id: 'fa-step-3',
        title: '03. Steam rice under wrapped lid',
        timerSeconds: 1800,
        nativeInstruction:
          'برنج را هرمی بریزید و با دم‌کنی روی شعله ملایم دم بگذارید.',
        romanizedInstruction:
          'Berenj rā herami berīzīd va rooye sho‘leh molāyem dam bogzārīd.',
        englishInstruction:
          'Mound the rice into a pyramid, cover with a towel-wrapped lid, and steam gently over low heat.',
        grammarTip:
          'Dam kardan means to steep or steam slowly — used for both Persian tea and fluffy rice.',
        highlightedTerms: [
          {
            term: 'شعله ملایم',
            romanized: 'sho‘leh molāyem',
            meaning: 'gentle low flame',
            partOfSpeech: 'Noun phrase',
          },
          {
            term: 'دم بگذارید',
            romanized: 'dam bogzārīd',
            meaning: 'let steam / steep',
            partOfSpeech: 'Verb (polite)',
          },
        ],
      },
      {
        id: 'fa-step-4',
        title: '04. Invert and scatter barberries',
        timerSeconds: 90,
        nativeInstruction:
          'برنج را در دیس برگردانید و با زرشک و خلال پسته تزیین کنید.',
        romanizedInstruction:
          'Berenj rā dar dīs bargardānīd va bā zereshk va pesteh tazyīn konīd.',
        englishInstruction:
          'Invert the crispy saffron crust onto a platter and jewel with sautéed barberries and pistachios.',
        grammarTip:
          'Notice گ (g) in برگردانید ("turn upside down") — another signature Persian letter.',
        highlightedTerms: [
          {
            term: 'زرشک',
            romanized: 'zereshk',
            meaning: 'barberries',
            partOfSpeech: 'Noun',
          },
          {
            term: 'پسته',
            romanized: 'pesteh',
            meaning: 'pistachios',
            partOfSpeech: 'Noun',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'fa-v-1',
        native: 'برنج',
        romanized: 'berenj',
        english: 'rice',
        partOfSpeech: 'Noun',
        exampleNative: 'برنج ایرانی بسیار معطر است.',
        exampleEnglish: 'Persian rice is very aromatic.',
      },
      {
        id: 'fa-v-2',
        native: 'ته‌دیگ',
        romanized: 'tah-dīg',
        english: 'crispy saffron rice crust',
        partOfSpeech: 'Noun',
        exampleNative: 'همه عاشق ته‌دیگ طلایی هستند.',
        exampleEnglish: 'Everyone loves golden tahdig.',
      },
      {
        id: 'fa-v-3',
        native: 'زعفران',
        romanized: 'za‘ferān',
        english: 'saffron',
        partOfSpeech: 'Noun',
        exampleNative: 'زعفران رنگ و بوی فوق‌العاده دارد.',
        exampleEnglish: 'Saffron has extraordinary color and aroma.',
      },
      {
        id: 'fa-v-4',
        native: 'پسته',
        romanized: 'pesteh',
        english: 'pistachio',
        partOfSpeech: 'Noun',
        exampleNative: 'خلال پسته سبز روی برنج.',
        exampleEnglish: 'Green pistachio slivers atop rice.',
      },
      {
        id: 'fa-v-5',
        native: 'کره',
        romanized: 'kareh',
        english: 'butter',
        partOfSpeech: 'Noun',
        exampleNative: 'کمی کره آب‌شده اضافه کنید.',
        exampleEnglish: 'Add a little melted butter.',
      },
      {
        id: 'fa-v-6',
        native: 'خوشمزه',
        romanized: 'khosh-mazeh',
        english: 'delicious',
        partOfSpeech: 'Adjective',
        exampleNative: 'این غذا خیلی خوشمزه است.',
        exampleEnglish: 'This dish is very delicious.',
      },
    ],
    quiz: [
      {
        id: 'fa-q-1',
        prompt: 'What are the two literal parts of "ته‌دیگ (tah-dīg)"?',
        nativeCue: 'ته + دیگ',
        options: [
          'Saffron + yogurt',
          'Bottom + cooking pot',
          'Sweet + sour',
          'Rice + pistachio',
        ],
        correctIndex: 1,
        explanation:
          'Tah means bottom and dīg means pot — the prized golden crust.',
      },
      {
        id: 'fa-q-2',
        prompt: 'Which ruby-red tart berry is "زرشک (zereshk)"?',
        options: ['Cranberry', 'Pomegranate', 'Barberry', 'Raspberry'],
        correctIndex: 2,
        explanation: 'Zereshk is tart barberry, sautéed briefly in butter.',
      },
      {
        id: 'fa-q-3',
        prompt: 'What does "پسته (pesteh)" mean?',
        options: ['Almond', 'Walnut', 'Pistachio', 'Saffron'],
        correctIndex: 2,
        explanation: 'Pesteh is pistachio — the origin of the English word!',
      },
      {
        id: 'fa-q-4',
        prompt: 'What does "خوشمزه (khosh-mazeh)" mean?',
        options: ['Crispy', 'Delicious', 'Salty', 'Cold'],
        correctIndex: 1,
        explanation: 'Khosh (good) + mazeh (taste) = delicious.',
      },
    ],
    phrasebook: [
      {
        id: 'fa-p-1',
        native: 'نوش جان!',
        romanized: 'Noosh-e jān!',
        english: 'May it nourish your soul! (Enjoy your meal)',
        context: 'Beloved Persian blessing before or after eating.',
      },
      {
        id: 'fa-p-2',
        native: 'دست شما درد نکنه!',
        romanized: 'Dast-e shomā dard nakoneh!',
        english: 'May your hands never ache! (Thank you for cooking)',
        context: 'Classic warm thank-you to the cook.',
      },
      {
        id: 'fa-p-3',
        native: 'بسیار خوشمزه است.',
        romanized: 'Besyār khosh-mazeh ast.',
        english: 'It is very delicious.',
        context: 'Gracious compliment at dinner.',
      },
      {
        id: 'fa-p-4',
        native: 'بفرمایید سر میز.',
        romanized: 'Befarmāyīd sar-e mīz.',
        english: 'Please come to the table.',
        context: 'Polite invitation to guests.',
      },
    ],
  },
  {
    id: 'swedish',
    language: 'Swedish',
    nativeLanguageName: 'Svenska',
    languageCode: 'sv-SE',
    region: 'Stockholm, Sweden',
    level: 'Beginner',
    prepMinutes: 45,
    servingsBase: 8,
    imagePath: '/src/assets/images/recipe_swedish_buns_1796647754980.jpg',
    dishName: 'Swedish Cardamom Knots',
    nativeDishName: 'Kardemummabullar',
    romanizedDishName: 'Kar-deh-mum-mah-bul-lar',
    summary:
      'Braid soft butter-enriched yeast dough with freshly ground green cardamom and pearl sugar for fika while learning Swedish Å, Ä, Ö vowels.',
    grammarFocus: 'Swedish extra vowels (Å, Ä, Ö) & definite noun suffixes (-en/-et)',
    ingredients: [
      {
        id: 'sv-ing-1',
        native: 'Vetemjöl',
        romanized: 'VEH-teh-myuhl',
        english: 'Strong bread flour',
        amount: 480,
        unit: 'g',
      },
      {
        id: 'sv-ing-2',
        native: 'Nymalen kardemumma',
        romanized: 'NY-mah-len kar-deh-mum-mah',
        english: 'Freshly crushed cardamom seeds',
        amount: 2,
        unit: 'tbsp',
      },
      {
        id: 'sv-ing-3',
        native: 'Rumsvarmt smör',
        romanized: 'rooms-varmt smuhr',
        english: 'Room-temperature butter',
        amount: 120,
        unit: 'g',
      },
      {
        id: 'sv-ing-4',
        native: 'Mjölk',
        romanized: 'myuhlk',
        english: 'Whole milk',
        amount: 250,
        unit: 'ml',
      },
      {
        id: 'sv-ing-5',
        native: 'Strösocker',
        romanized: 'STRUH-sok-er',
        english: 'Granulated sugar',
        amount: 80,
        unit: 'g',
      },
      {
        id: 'sv-ing-6',
        native: 'Pärlsocker',
        romanized: 'PAIRL-sok-er',
        english: 'Swedish pearl sugar',
        amount: 3,
        unit: 'tbsp',
      },
    ],
    steps: [
      {
        id: 'sv-step-1',
        title: '01. Mortar-crush green cardamom',
        timerSeconds: 120,
        nativeInstruction:
          'Stöt kardemummakärnorna grovt i en mortel för rikast arom.',
        romanizedInstruction:
          'Stuht kar-deh-mum-mah-chair-nor-nah groovt ee en mor-tel.',
        englishInstruction:
          'Coarsely crush whole cardamom seeds in a mortar so the oils stay bright and fragrant.',
        grammarTip:
          'Notice ö in stöt ("crush") and smör ("butter"): rounded lips pronouncing "uh/eu".',
        highlightedTerms: [
          {
            term: 'Stöt',
            romanized: 'stuht',
            meaning: 'crush / pound',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'mortel',
            romanized: 'mor-tel',
            meaning: 'mortar',
            partOfSpeech: 'Noun',
          },
        ],
      },
      {
        id: 'sv-step-2',
        title: '02. Knead buttery cardamom dough',
        timerSeconds: 480,
        nativeInstruction:
          'Knåda ihop mjöl, mjölk, smör, socker och kardemumma till en smidig deg.',
        romanizedInstruction:
          'KNOH-dah ee-hop myuhl, myuhlk, smuhr ock kar-deh-mum-mah.',
        englishInstruction:
          'Knead flour, milk, butter, sugar, and cardamom together into a supple, elastic dough.',
        grammarTip:
          'In Knåda, both the K and N are spoken, and å sounds like "oh" in "more"!',
        highlightedTerms: [
          {
            term: 'Knåda',
            romanized: 'knoh-dah',
            meaning: 'knead',
            partOfSpeech: 'Verb (imperative)',
          },
          {
            term: 'smör',
            romanized: 'smuhr',
            meaning: 'butter',
            partOfSpeech: 'Noun (neuter)',
          },
          {
            term: 'deg',
            romanized: 'dayg',
            meaning: 'dough',
            partOfSpeech: 'Noun',
          },
        ],
      },
      {
        id: 'sv-step-3',
        title: '03. Twist into bakery knots',
        timerSeconds: 300,
        nativeInstruction:
          'Kavla ut degen, bred på fyllningen, skär i remsor och snurra till knutar.',
        romanizedInstruction:
          'KAV-lah oot DAY-gen, bred poh FYLL-ning-en, shair ee rem-sor.',
        englishInstruction:
          'Roll out the dough, spread the spiced butter filling, slice strips, and twist into knots.',
        grammarTip:
          'Swedish puts "the" at the end of nouns: deg → degen ("the dough"), fyllning → fyllningen ("the filling").',
        highlightedTerms: [
          {
            term: 'Kavla ut',
            romanized: 'kav-lah oot',
            meaning: 'roll out',
            partOfSpeech: 'Verb phrase',
          },
          {
            term: 'knutar',
            romanized: 'knoo-tar',
            meaning: 'knots',
            partOfSpeech: 'Noun (pl.)',
          },
        ],
      },
      {
        id: 'sv-step-4',
        title: '04. Glaze, sprinkle, and bake',
        timerSeconds: 660,
        nativeInstruction:
          'Pensla bullarna med ägg, strö över pärlsocker och grädda gyllenbruna.',
        romanizedInstruction:
          'PENS-lah bool-lar-nah med egg, struh uh-ver pairl-sok-er.',
        englishInstruction:
          'Brush the buns with beaten egg, scatter pearl sugar, and bake until deeply golden.',
        grammarTip:
          'Notice all three extra Swedish letters in one step: på (å), ägg/pärlsocker (ä), and strö/över (ö)!',
        highlightedTerms: [
          {
            term: 'ägg',
            romanized: 'egg',
            meaning: 'egg',
            partOfSpeech: 'Noun',
          },
          {
            term: 'pärlsocker',
            romanized: 'pairl-sok-er',
            meaning: 'pearl sugar',
            partOfSpeech: 'Noun',
          },
          {
            term: 'grädda',
            romanized: 'gred-dah',
            meaning: 'bake (pastries)',
            partOfSpeech: 'Verb (imperative)',
          },
        ],
      },
    ],
    vocab: [
      {
        id: 'sv-v-1',
        native: 'Smör',
        romanized: 'smuhr',
        english: 'butter',
        partOfSpeech: 'Noun',
        exampleNative: 'Äkta svenskt smör.',
        exampleEnglish: 'Real Swedish butter.',
      },
      {
        id: 'sv-v-2',
        native: 'Mjöl',
        romanized: 'myuhl',
        english: 'flour',
        partOfSpeech: 'Noun',
        exampleNative: 'Vetemjöl av hög kvalitet.',
        exampleEnglish: 'High-quality wheat flour.',
      },
      {
        id: 'sv-v-3',
        native: 'Deg',
        romanized: 'dayg',
        english: 'dough',
        partOfSpeech: 'Noun',
        exampleNative: 'Låt degen jäsa i fyrtio minuter.',
        exampleEnglish: 'Let the dough rise for forty minutes.',
      },
      {
        id: 'sv-v-4',
        native: 'Grädda',
        romanized: 'gred-dah',
        english: 'to bake (buns/cakes)',
        partOfSpeech: 'Verb',
        exampleNative: 'Grädda mitt i ugnen.',
        exampleEnglish: 'Bake in the middle of the oven.',
      },
      {
        id: 'sv-v-5',
        native: 'Socker',
        romanized: 'sok-er',
        english: 'sugar',
        partOfSpeech: 'Noun',
        exampleNative: 'Toppa med pärlsocker.',
        exampleEnglish: 'Top with pearl sugar.',
      },
      {
        id: 'sv-v-6',
        native: 'Fika',
        romanized: 'FEE-kah',
        english: 'coffee & pastry break',
        partOfSpeech: 'Noun / Verb',
        exampleNative: 'Ska vi ta en fika?',
        exampleEnglish: 'Shall we take a coffee & bun break?',
      },
    ],
    quiz: [
      {
        id: 'sv-q-1',
        prompt: 'What does "smör" mean in Swedish?',
        nativeCue: 'rumsvarmt smör',
        options: ['Milk', 'Butter', 'Cardamom', 'Flour'],
        correctIndex: 1,
        explanation: 'Smör is butter; mjöl is flour and mjölk is milk.',
      },
      {
        id: 'sv-q-2',
        prompt: 'How does Swedish express "the dough" from "deg"?',
        options: ['en deg', 'degen', 'degar', 'deg på'],
        correctIndex: 1,
        explanation:
          'Swedish attaches the definite article as a suffix: deg → degen.',
      },
      {
        id: 'sv-q-3',
        prompt: 'What is Swedish "fika"?',
        options: [
          'A kneading technique',
          'A cherished social coffee-and-pastry break',
          'Coarse pearl sugar',
          'A baking sheet',
        ],
        correctIndex: 1,
        explanation:
          'Fika is both a noun and verb for pausing to enjoy coffee and buns together.',
      },
      {
        id: 'sv-q-4',
        prompt: 'What does "grädda" instruct you to do?',
        options: ['Crush seeds', 'Bake in the oven', 'Whisk milk', 'Slice knots'],
        correctIndex: 1,
        explanation: 'Grädda means to bake pastries, waffles, or bread.',
      },
    ],
    phrasebook: [
      {
        id: 'sv-p-1',
        native: 'Smaklig måltid!',
        romanized: 'SMAHK-lig MOHL-teed!',
        english: 'Enjoy your meal!',
        context: 'Warm Swedish dining wish.',
      },
      {
        id: 'sv-p-2',
        native: 'Jättegott!',
        romanized: 'YET-teh-got!',
        english: 'Super delicious!',
        context: 'Everyday praise for pastries or dinner.',
      },
      {
        id: 'sv-p-3',
        native: 'En kardemummabulle och en kaffe, tack.',
        romanized: 'En kar-deh-mum-mah-bul-leh ock en kaffe, tack.',
        english: 'One cardamom bun and a coffee, thank you.',
        context: 'Classic fika order at a Swedish konditori.',
      },
      {
        id: 'sv-p-4',
        native: 'Hembakat',
        romanized: 'HEM-bah-kat',
        english: 'Home-baked',
        context: 'Badge of pride on Swedish bakery boards.',
      },
    ],
  },
];
