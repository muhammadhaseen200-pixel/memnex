export interface ProblemBlock {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export type ApplicationCategory = 'all' | 'learning' | 'work' | 'care';

export interface ApplicationItem {
  id: string;
  index: string;
  audience: string;
  category: Exclude<ApplicationCategory, 'all'>;
  headline: string;
  description: string;
  exampleQuery?: string;
  disclaimer?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface TechLayer {
  id: string;
  name: string;
  role: string;
  description: string;
  stageLabel: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  techId: string;
}

export interface PrivacyPrinciple {
  number: string;
  title: string;
  description: string;
}

export const PROBLEM_BLOCKS: ProblemBlock[] = [
  {
    number: '01',
    title: 'Information overload',
    description:
      'Every day brings lectures, briefings, instructions, and passing remarks faster than anyone can reliably write down or retain.',
  },
  {
    number: '02',
    title: 'Forgotten conversations',
    description:
      'Spoken agreements, explanations, and nuances vanish moments after a conversation ends—leaving people guessing what was actually said.',
  },
  {
    number: '03',
    title: 'Important details lost over time',
    description:
      'Even when notes or audio recordings exist, locating a single fact weeks later requires sifting through fragmented files and hours of playback.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Capture',
    description:
      'The wearable recording system captures audio when deliberately activated and with the knowledge and consent of people involved.',
    detail: 'Intentional physical activation with visible status awareness.',
  },
  {
    step: '02',
    title: 'Transcribe',
    description:
      'AI speech recognition converts recorded speech into written text using Moonshine.',
    detail: 'Efficient local-friendly speech-to-text transcription.',
  },
  {
    step: '03',
    title: 'Organise',
    description:
      'The information is saved in a persistent memory database.',
    detail: 'Structured records stored inside SQLite for dependable recall.',
  },
  {
    step: '04',
    title: 'Understand',
    description:
      'The application processes questions and searches the saved information.',
    detail: 'Context-aware matching against your recorded archive.',
  },
  {
    step: '05',
    title: 'Retrieve',
    description:
      'The user receives relevant information through a simple conversational interface.',
    detail: 'Natural answers grounded strictly in saved memories.',
  },
];

export const APPLICATIONS: ApplicationItem[] = [
  {
    id: 'students',
    index: '01',
    audience: 'Students',
    category: 'learning',
    headline: 'Never lose an important lesson.',
    description:
      'Students can retrieve previously recorded teacher explanations, classroom discussions and important study information.',
    exampleQuery: 'What did my teacher explain about photosynthesis?',
    image: '/src/assets/images/app_students_lecture_1797185751648.jpg',
    imageAlt: 'University students listening attentively in a modern lecture hall',
    featured: true,
  },
  {
    id: 'professionals',
    index: '02',
    audience: 'Professionals',
    category: 'work',
    headline: 'Every meeting matters.',
    description:
      'Professionals can retrieve meeting discussions, instructions, project decisions and previously discussed responsibilities.',
    exampleQuery: "What tasks were assigned to me during yesterday's meeting?",
    image: '/src/assets/images/app_professionals_meeting_1797185752070.jpg',
    imageAlt: 'Professionals having a focused discussion around a conference table',
    featured: true,
  },
  {
    id: 'dementia',
    index: '03',
    audience: 'People Living With Dementia',
    category: 'care',
    headline: 'Supporting everyday memory.',
    description:
      'MEMNEX aims to help people living with dementia retrieve previously recorded conversations, plans and familiar information. It may also support caregivers in helping users recall everyday details.',
    exampleQuery: 'What did my daughter tell me about our plans?',
    disclaimer:
      'Assistive technology concept only — not a cure, diagnostic tool, or replacement for professional dementia care.',
    image: '/src/assets/images/app_dementia_care_1797185753255.jpg',
    imageAlt: 'Older mother and her adult daughter sharing tea and speaking warmly at a kitchen table',
    featured: true,
  },
  {
    id: 'business-owners',
    index: '04',
    audience: 'Business Owners',
    category: 'work',
    headline: 'Remember every important detail.',
    description:
      'Retrieve customer requirements, supplier discussions and business conversations that have been saved.',
    exampleQuery: 'What specifications did that customer request?',
    image: '/src/assets/images/app_business_owner_1797185752739.jpg',
    imageAlt: 'Studio owner reviewing plans and material samples with a client',
  },
  {
    id: 'engineers',
    index: '05',
    audience: 'Engineers and Technicians',
    category: 'work',
    headline: 'Keep important knowledge accessible.',
    description:
      'Retrieve previously recorded technical discussions, maintenance instructions and project requirements.',
    image: '/src/assets/images/app_engineers_lab_1797185755242.jpg',
    imageAlt: 'Two engineers inspecting precision parts and technical schematics in a workshop',
  },
  {
    id: 'journalists',
    index: '06',
    audience: 'Journalists and Researchers',
    category: 'learning',
    headline: 'Find the detail that matters.',
    description:
      'Search previously recorded interviews and retrieve relevant information without manually listening to entire recordings.',
  },
  {
    id: 'families',
    index: '07',
    audience: 'Families and Elderly People',
    category: 'care',
    headline: 'Keep everyday information close.',
    description:
      'Retrieve saved family conversations, agreed plans, important discussions and everyday information.',
  },
];

export const ARCHITECTURE_PIPELINE: ArchitectureNode[] = [
  {
    id: 'node-wearable',
    label: 'Wearable Device',
    sublabel: 'Consent-led acoustic capture',
    techId: 'hardware',
  },
  {
    id: 'node-audio',
    label: 'Audio Files',
    sublabel: 'MicroSD local recording',
    techId: 'storage',
  },
  {
    id: 'node-speech',
    label: 'Speech Recognition',
    sublabel: 'Moonshine transcription',
    techId: 'moonshine',
  },
  {
    id: 'node-db',
    label: 'Memory Database',
    sublabel: 'SQLite persistent records',
    techId: 'sqlite',
  },
  {
    id: 'node-search',
    label: 'AI Search',
    sublabel: 'Contextual retrieval',
    techId: 'retrieval',
  },
  {
    id: 'node-user',
    label: 'User',
    sublabel: 'Conversational answer',
    techId: 'interface',
  },
];

export const TECH_LAYERS: TechLayer[] = [
  {
    id: 'hardware',
    name: 'Audio recording hardware',
    role: 'Captures audio',
    stageLabel: 'Hardware Layer',
    description:
      'Low-power capture architecture designed to activate only through deliberate user control.',
  },
  {
    id: 'microphone',
    name: 'Microphone',
    role: 'Receives spoken information',
    stageLabel: 'Acoustic Input',
    description:
      'Sensitive voice pickup tuned for clear everyday speech in classrooms, offices, and living spaces.',
  },
  {
    id: 'storage',
    name: 'MicroSD storage',
    role: 'Stores recordings',
    stageLabel: 'Local Media',
    description:
      'Removable solid-state storage holds recorded audio files securely prior to transcription.',
  },
  {
    id: 'moonshine',
    name: 'Moonshine',
    role: 'Converts speech into text',
    stageLabel: 'Speech Recognition',
    description:
      'Modern AI speech recognition turns spoken dialogue into readable, searchable written transcripts.',
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    role: 'Provides persistent memory storage',
    stageLabel: 'Memory Database',
    description:
      'Lightweight, dependable relational storage organizes transcripts for fast, structured retrieval.',
  },
  {
    id: 'retrieval',
    name: 'AI retrieval system',
    role: 'Searches saved information and generates relevant responses',
    stageLabel: 'AI Search',
    description:
      'Interprets natural-language questions, locates matching saved entries, and grounds answers strictly in recorded facts.',
  },
  {
    id: 'interface',
    name: 'Conversational interface',
    role: 'Lets users ask questions naturally',
    stageLabel: 'User Experience',
    description:
      'A calm question-and-answer experience so anyone can recall information without technical complexity.',
  },
];

export const SAMPLE_MEMORY =
  'Your biology test is on Thursday. Your teacher asked you to study Life Processes.';

export const DEMO_SUGGESTIONS = [
  'When is my biology test?',
  'What chapters should I study?',
  'What did my teacher say?',
];

export function resolveDemoAnswer(question: string): {
  answer: string;
  matched: boolean;
  sourceExcerpt: string;
} {
  const q = question.toLowerCase().trim();

  if (
    q.includes('when') ||
    q.includes('date') ||
    q.includes('day') ||
    q.includes('thursday') ||
    (q.includes('biology') && q.includes('test') && !q.includes('study') && !q.includes('chapter') && !q.includes('teacher'))
  ) {
    return {
      matched: true,
      answer: 'According to your saved memory, your biology test is on Thursday.',
      sourceExcerpt: '"Your biology test is on Thursday."',
    };
  }

  if (
    q.includes('chapter') ||
    q.includes('study') ||
    q.includes('topic') ||
    q.includes('life processes') ||
    q.includes('what should i')
  ) {
    return {
      matched: true,
      answer: 'Your saved memory states that your teacher asked you to study Life Processes.',
      sourceExcerpt: '"Your teacher asked you to study Life Processes."',
    };
  }

  if (q.includes('teacher') || q.includes('say') || q.includes('asked') || q.includes('biology')) {
    return {
      matched: true,
      answer:
        'Your teacher asked you to study Life Processes for your biology test on Thursday.',
      sourceExcerpt: SAMPLE_MEMORY,
    };
  }

  return {
    matched: false,
    answer:
      'No saved memory matches that question. In this demonstration, MEMNEX only answers using the sample saved memory shown above.',
    sourceExcerpt: 'No matching record in sample memory.',
  };
}

export const SOCIAL_IMPACT_GOALS: string[] = [
  'Support people who struggle with remembering everyday information.',
  'Help students retrieve educational information.',
  'Improve access to previously discussed workplace information.',
  'Support elderly people and caregivers.',
  'Make personal information easier to organise and retrieve.',
];

export const PRIVACY_PRINCIPLES: PrivacyPrinciple[] = [
  {
    number: '01',
    title: 'Knowledge and consent',
    description:
      'Recording is designed to require explicit awareness and consent from everyone participating in a conversation.',
  },
  {
    number: '02',
    title: 'Visible indicator & physical stop control',
    description:
      'A clear, visible recording indicator and dedicated physical stop control ensure users and nearby people always know when capture is active.',
  },
  {
    number: '03',
    title: 'Secure storage & user-controlled deletion',
    description:
      'Saved recordings and transcripts remain under the user’s authority, with straightforward control to review or permanently delete entries.',
  },
  {
    number: '04',
    title: 'Strictly grounded responses',
    description:
      'The system only answers using information that was actually recorded and saved—never inventing unrecorded facts.',
  },
  {
    number: '05',
    title: 'Human verification for critical details',
    description:
      'Automated speech recognition can occasionally mishear words, so users are encouraged to review important instructions and commitments.',
  },
];
