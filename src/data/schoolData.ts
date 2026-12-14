import monk640 from '../pics/monk-640.webp';
import monk1280 from '../pics/monk-1280.webp';
import play640 from '../pics/play-640.webp';
import play1280 from '../pics/play-1280.webp';
import awardCelebration from '../pics/Indian Student Award Celebration.png';
import fbPhoto1 from '../pics/FB_IMG_1797263430107.jpg';
import fbPhoto2 from '../pics/FB_IMG_1797263433938.jpg';
import fbPhoto3 from '../pics/FB_IMG_1797263436266.jpg';
import fbPhoto4 from '../pics/FB_IMG_1797263438774.jpg';
import fbPhoto5 from '../pics/facebook_1797263470034_7538269361418043262.jpg';
import geminiImg1 from '../pics/Gemini_Generated_Image_d13422d13422d134.png';
import geminiImg2 from '../pics/Gemini_Generated_Image_dwtqksdwtqksdwtq.png';
import geminiImg3 from '../pics/Gemini_Generated_Image_nc66g5nc66g5nc66.png';
import geminiImg4 from '../pics/Gemini_Generated_Image_u6gaxfu6gaxfu6ga.png';

export const IMAGES = {
  contemplativeMonkCourtyard: monk1280,
  megaMenuCampus: fbPhoto1,
  heroSchoolChildren: fbPhoto2,
  founderPortrait: monk1280,
  principalPortrait: fbPhoto3,
  featuredAdmissions: fbPhoto4,
  featuredAnnualDay: awardCelebration,
  featuredScienceFair: geminiImg1,
  commitmentLearning: fbPhoto5,
  commitmentHealth: fbPhoto2,
  commitmentSkills: play1280,
  impactBannerLearning: geminiImg2,
  impactBannerTeachers: fbPhoto3,
  learningHeroClassroom: geminiImg1,
  learningStripComputers: geminiImg3,
  learningStripPlay: play1280,
  learningQuoteBanner: geminiImg4,
  healthMiddayMeal: fbPhoto2,
  skillsGardening: geminiImg2,
  safetyEvacuationDrill: fbPhoto1,
  heritageVivekanandaPortrait: monk1280,
  heritageMorningAssembly: fbPhoto1,
  teacherPortrait1: fbPhoto4,
  teacherPortrait2: fbPhoto3,
  parentPortrait: fbPhoto5,
} as const;

export const IMAGE_SRCSETS: Record<string, string> = {
  [monk1280]: `${monk640} 640w, ${monk1280} 1280w`,
  [play1280]: `${play640} 640w, ${play1280} 1280w`,
};

export const SCHOOL_INFO = {
  name: 'Vivekananda ShikyaKendra',
  shortLocation: 'Kuruda, Bahanaga, Balasore, Odisha',
  addressLines: ['Vivekananda ShikyaKendra', 'Kuruda, Bahanaga Block', 'Balasore, Odisha'],
};

export interface PhotoStripItem {
  label: string;
  src: string;
  alt: string;
  widthClass: string;
  offsetClass: string;
  speed: number;
}

export const PHOTO_STRIP_ITEMS: PhotoStripItem[] = [
  {
    label: '01 · In class',
    src: IMAGES.commitmentLearning,
    alt: 'Students sit at classroom desks during a lesson.',
    widthClass: 'w-[280px] sm:w-[320px]',
    offsetClass: 'mt-0',
    speed: 1,
  },
  {
    label: '02 · The library',
    src: IMAGES.learningStripComputers,
    alt: 'Students browse the shelves in the school library.',
    widthClass: 'w-[240px] sm:w-[270px]',
    offsetClass: 'mt-12',
    speed: 1.08,
  },
  {
    label: '03 · Assembly',
    src: IMAGES.heritageMorningAssembly,
    alt: 'Students gathered for a school assembly.',
    widthClass: 'w-[300px] sm:w-[350px]',
    offsetClass: 'mt-3',
    speed: 0.94,
  },
  {
    label: '04 · Outside',
    src: IMAGES.featuredAdmissions,
    alt: 'Students meet outside a school building.',
    widthClass: 'w-[250px] sm:w-[290px]',
    offsetClass: 'mt-16',
    speed: 1.12,
  },
  {
    label: '05 · Together',
    src: IMAGES.parentPortrait,
    alt: 'A group of students gathers in the school grounds.',
    widthClass: 'w-[290px] sm:w-[340px]',
    offsetClass: 'mt-4',
    speed: 0.98,
  },
  {
    label: '06 · The campus',
    src: IMAGES.commitmentSkills,
    alt: 'A view of the school courtyard.',
    widthClass: 'w-[240px] sm:w-[280px]',
    offsetClass: 'mt-14',
    speed: 1.06,
  },
];

export interface InsightArticle {
  slug: string;
  category: string;
  date: string;
  author: string;
  title: string;
  excerpt: string;
  img: string;
  imgAlt: string;
  quote: string;
  body: string[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'science-projects',
    category: 'Science',
    date: 'School notes',
    author: 'Vivekananda ShikyaKendra',
    title: 'Follow the question.',
    excerpt: 'A science lesson can begin with something ordinary: a shadow changing shape, rain on the ground or a seed opening.',
    img: IMAGES.featuredScienceFair,
    imgAlt: 'Students working during a classroom lesson.',
    quote: 'Look closely. Ask once more.',
    body: [
      'A question is often the beginning of a science lesson. What makes a shadow move? Where does a puddle go after the sun comes out?',
      'Children learn to notice, compare and explain. They make a guess, look for a clue and see whether the evidence agrees.',
      'The answer matters. So does learning how to find it.',
    ],
  },
  {
    slug: 'annual-day-odia-folk-traditions',
    category: 'School day',
    date: 'School notes',
    author: 'Vivekananda ShikyaKendra',
    title: 'A shared start.',
    excerpt: 'Before separate lessons begin, a school gathering gives everyone a moment to pause and turn towards the day.',
    img: IMAGES.featuredAnnualDay,
    imgAlt: 'Students taking part in an outdoor school activity.',
    quote: 'The day begins together.',
    body: [
      'The morning has its own sounds: bags being set down, friends finding each other and a bell calling the school together.',
      'A shared beginning helps children leave the walk to school behind and settle into the work ahead.',
      'Then the doors open. The day breaks into classrooms, books and new questions.',
    ],
  },
  {
    slug: 'student-kitchen-garden-harvest',
    category: 'Seasons',
    date: 'School notes',
    author: 'Vivekananda ShikyaKendra',
    title: 'When the rain arrives.',
    excerpt: 'In Balasore, monsoon weather changes the walk to school and the sound of a classroom.',
    img: IMAGES.skillsGardening,
    imgAlt: 'The school courtyard and surrounding buildings.',
    quote: 'Rain changes the rhythm.',
    body: [
      'A Balasore monsoon can make an ordinary morning feel different. The path is wet, the air is cooler and rain taps against the roof.',
      'Inside, books open and lessons continue. Outside, the courtyard carries the marks of the weather.',
      'A season becomes part of the school day, whether anyone planned a lesson around it or not.',
    ],
  },
  {
    slug: 'pre-monsoon-preparedness-kuruda',
    category: 'Safety',
    date: 'School notes',
    author: 'Vivekananda ShikyaKendra',
    title: 'Know where to ask.',
    excerpt: 'Clear information helps families plan a school visit and understand the routines of the day.',
    img: IMAGES.safetyEvacuationDrill,
    imgAlt: 'Students gathered for a school assembly.',
    quote: 'A clear answer helps.',
    body: [
      'A first visit brings practical questions. Where should we go? When is the office open? Who can explain the next step?',
      'The school office is the best place to get current details. A quick call before travelling can save time.',
      'When information is clear, families can focus on what matters: finding the right place for a child to learn.',
    ],
  },
];

export interface ResourceItem {
  id: string;
  title: string;
  category: 'Reading' | 'Number work' | 'Writing' | 'Family guide';
  updated: string;
  summary: string;
  content: string;
}

export const RESOURCES: ResourceItem[] = [
  {
    id: 'read-together',
    title: 'Read together, one page at a time',
    category: 'Reading',
    updated: 'Home practice',
    summary: 'A short routine for sharing a story, noticing new words and talking about what happened.',
    content: [
      'Choose a short story, a page from a book or a familiar sign.',
      'Take turns reading a sentence. Pause when a new word appears and talk about what it might mean.',
      'At the end, ask: Which part would you tell someone else about?',
    ].join('\n'),
  },
  {
    id: 'number-walk',
    title: 'A number walk around home',
    category: 'Number work',
    updated: 'Home practice',
    summary: 'Use everyday objects to practise counting, comparing and explaining a simple answer.',
    content: [
      'Pick a few safe, familiar objects such as spoons, leaves or buttons.',
      'Count them together. Make two groups and ask which has more, fewer or the same.',
      'Invite the child to explain how they worked it out.',
    ].join('\n'),
  },
  {
    id: 'tell-the-story',
    title: 'Tell a story from the day',
    category: 'Writing',
    updated: 'Home practice',
    summary: 'Turn one small moment into a few spoken or written sentences.',
    content: [
      'Think of one thing that happened today: a game, a walk, a question or a surprise.',
      'Say what happened first, what came next and how it ended.',
      'Write or draw the story. Add one detail that helps someone else picture it.',
    ].join('\n'),
  },
  {
    id: 'ask-why',
    title: 'Ask why, then look closely',
    category: 'Family guide',
    updated: 'A simple activity',
    summary: 'A gentle prompt for exploring an everyday question without needing special equipment.',
    content: [
      'Choose something nearby: a shadow, a plant, a puddle or a paper plane.',
      'Ask what you notice and what you wonder. Make a guess together.',
      'Look again later. Did anything change? What might explain it?',
    ].join('\n'),
  },
  {
    id: 'ready-for-tomorrow',
    title: 'A calm start to tomorrow',
    category: 'Family guide',
    updated: 'A simple routine',
    summary: 'A small evening routine can make the next school morning feel less hurried.',
    content: [
      'Set aside the school bag and check that books are ready.',
      'Choose clothes and fill a water bottle if that is part of your family routine.',
      'Leave the morning for breakfast, a kind goodbye and the walk to school.',
    ].join('\n'),
  },
];
