/* ==========================================================================
   Content + game data. Edit anything here to change the story's facts.
   ========================================================================== */

const PASSCODE = '2909';

const PHOTO_COUNTS = {
  cute: 62,
  funny: 18,
  hot: 20,
  together: 11,
  cringe: 3,
  with_friends: 7
};

const CAT_LABELS = {
  cute: 'cute 🥹',
  funny: 'funny 🤪',
  hot: 'hot 🔥',
  together: 'us ♡',
  cringe: 'cringe 🫠',
  with_friends: 'with friends 👯'
};

const TRACKS = {
  'fantastic-baby': { file: 'assets/music/fantastic-baby.mp3', title: 'Fantastic Baby — BIGBANG' },
  'bin-tere':       { file: 'assets/music/bin-tere.mp3', title: 'Bin Tere — I Hate Luv Storys' },
  'dildara':        { file: 'assets/music/dildara.mp3', title: 'Dildara — Ra.One' },
  'sheela-ki-jawani':{ file: 'assets/music/sheela-ki-jawani.mp3', title: 'Sheela Ki Jawani — Tees Maar Khan' },
  'love-you-sasha': { file: 'assets/music/love-you-sasha.mp3', title: 'Love You Sasha — Taniauxa' },
  'kaise-mujhe':    { file: 'assets/music/kaise-mujhe.mp3', title: 'Kaise Mujhe Tum Mil Gaye — Ghajini' }
};

const GAMES = {

  /* ---------- Prologue : the lie detector ---------- */
  prologue: {
    type: 'quiz',
    title: 'THE LIE DETECTOR',
    sub: 'Before we begin — prove you know how this whole mess started. 🕵️',
    questions: [
      {
        q: 'How did our story actually begin?',
        options: ['You pretended to be my girlfriend in front of my friends', 'A dating app', 'A random road argument', 'A DM at 2 a.m.'],
        answer: 0
      },
      {
        q: 'And what happened after the pretending?',
        options: ['We both fell in love for real', 'We stayed fake forever', 'We never spoke again', 'We became rivals'],
        answer: 0
      },
      {
        q: 'What do I see when I look at you?',
        options: ['The carefree person I always wanted to be', 'My pending bills', 'A very strict boss', 'A fellow accountant'],
        answer: 0
      }
    ],
    success: 'Correct. The lie was the best thing that ever happened to me.',
    emoji: '🕵️💖'
  },

  /* ---------- Chapter 01 : the memory test ---------- */
  memory: {
    type: 'quiz',
    title: 'THE MEMORY TEST',
    sub: 'Prove you still remember the beginning. 😌',
    questions: [
      {
        q: 'Where did we first meet?',
        options: ['On a road, randomly walking', 'At a birthday party', 'In a library', 'At a metro station'],
        answer: 0
      },
      {
        q: 'What did we do right after we met?',
        options: ['Went to eat biryani', 'Went shopping', 'Went to a movie', 'Went straight home'],
        answer: 0
      },
      {
        q: 'Where did we go stargazing?',
        options: ['In front of Dmart', 'On a rooftop', 'At the beach', 'In a park'],
        answer: 0
      },
      {
        q: "What is my favourite song? (the one I had before you)",
        options: ['Kun Faya Kun', 'Bin Tere', 'Dildara', 'Sheela Ki Jawani'],
        answer: 0
      }
    ],
    success: 'You remembered everything. Obviously. 💅',
    emoji: '🧠💖'
  },

  /* ---------- Chapter 02 : her fire ---------- */
  fire: {
    type: 'quiz',
    title: 'THE FIRE QUIZ',
    sub: 'A quiz about the most dangerous person in this website. 🔥',
    questions: [
      {
        q: 'Who won that argument with the cab driver?',
        options: ['You. Obviously.', 'The cab driver', 'The law', 'Nobody — it was a draw'],
        answer: 0
      },
      {
        q: 'What was in your hand during the argument?',
        options: ['A burning cigarette', 'A latte', 'A textbook', 'A bouquet'],
        answer: 0
      },
      {
        q: 'What is your deadliest weapon?',
        options: ['That unrepentant confidence', 'My cooking', 'My singing', 'My spreadsheet skills'],
        answer: 0
      }
    ],
    success: 'Correct. You are, in fact, a force of nature. 🔥',
    emoji: '🔥😤'
  },

  /* ---------- Chapter 03 : the cringe files ---------- */
  cringe: {
    type: 'quiz',
    title: 'CRINGE OR LEGEND?',
    sub: 'There are no wrong answers. Except these ones. 🤪',
    questions: [
      {
        q: 'Is being "annoying" a flaw?',
        options: ['No — it is the best part of you', 'Yes, obviously', 'Only on Mondays', 'Ask my family'],
        answer: 0
      },
      {
        q: 'What must you never stop being?',
        options: ['A kid', 'An accountant', 'Quiet', 'Extremely serious'],
        answer: 0
      },
      {
        q: 'Which song is the official soundtrack to your chaos?',
        options: ['Love You Sasha', 'Kun Faya Kun', 'Dildara', 'A lullaby'],
        answer: 0
      }
    ],
    success: 'Certified legend. Chaos included. 🫠',
    emoji: '🤪💅'
  },

  /* ---------- Chapter 04 : timeline puzzle ---------- */
  timeline: {
    type: 'timeline',
    title: 'PUT OUR HISTORY IN ORDER',
    sub: 'Tap the dates in the order they happened. No cheating. 👀',
    items: [
      { label: '16 SEP', hint: 'the road' },
      { label: '11 OCT', hint: 'the first hug' },
      { label: '02 DEC', hint: 'the cheek' },
      { label: '03 DEC', hint: 'the lips' }
    ],
    success: 'Perfect order. You remember better than I do. 🥹',
    emoji: '🗓️💖'
  },

  /* ---------- Chapter 05 : the forgiveness game ---------- */
  forgive: {
    type: 'forgive',
    title: 'DO YOU FORGIVE ME?',
    sub: 'Try clicking "No". I dare you. 😈'
  },

  /* ---------- Chapter 06 : the little details ---------- */
  details: {
    type: 'quiz',
    title: 'THE LITTLE DETAILS',
    sub: 'The small stuff is the big stuff. Prove it. 🍽️',
    questions: [
      {
        q: 'What was the first gift I ever gave you?',
        options: ['A pack of Russian cigarettes', 'Roses', 'A ring', 'A diary'],
        answer: 0
      },
      {
        q: 'Who handed us the lighter afterwards?',
        options: ['A random uncle', 'The cab driver', 'Your brother', 'The shopkeeper'],
        answer: 0
      },
      {
        q: 'What do I call you at the end of every day?',
        options: ['The dessert in my plate', 'A pending task', 'A reminder', 'An unread email'],
        answer: 0
      }
    ],
    success: 'You know me better than I know myself. 🍮',
    emoji: '🍮💖'
  },

  /* ---------- Chapter 07 : the future ---------- */
  future: {
    type: 'quiz',
    title: 'THE FUTURE, ACCORDING TO ME',
    sub: 'Three questions about everything I want with you. 🌅',
    questions: [
      {
        q: 'What is the first thing I want to do when we move in?',
        options: ['Wake you up with a sunrise', 'Buy a new AC', 'Adopt a cat', 'Renovate the kitchen'],
        answer: 0
      },
      {
        q: 'Where do I want to kiss you?',
        options: ['Somewhere dark on a bike ride', 'In a library', 'At the office', 'In a grocery queue'],
        answer: 0
      },
      {
        q: 'How long do I want you to annoy me?',
        options: ['Forever', 'Until Friday', 'One week', 'Until I say sorry'],
        answer: 0
      }
    ],
    success: 'Then let\'s make all of it happen. 🌅🛵',
    emoji: '🌅💋'
  },

  /* ---------- Finale : the cling-o-meter ---------- */
  cling: {
    type: 'cling',
    title: 'THE CLING-O-METER',
    sub: 'Tap the button. Get more annoying. It is your duty. 🧷',
    messages: [
      '8% — a tiny shred of attachment. cute.',
      '24% — you are getting clingy. keep going.',
      '41% — I can feel the annoyance building.',
      '58% — this is the good stuff right here.',
      '74% — approaching full diva meltdown.',
      '91% — you are basically glued to me now.',
      '100% — CONFIRMED: you will annoy me forever. 💖'
    ]
  }
};
