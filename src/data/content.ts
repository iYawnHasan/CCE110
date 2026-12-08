export type ViewId = 'overview' | 'positionality' | 'ok-computer' | 'connections' | 'works-cited';

export type PositionalityCategory =
  | 'all'
  | 'hometown'
  | 'athletics'
  | 'community'
  | 'transfer'
  | 'stem';

export interface PositionalityPhotoItem {
  id: string;
  figureNumber: string;
  title: string;
  highlighterTag: string;
  category: Exclude<PositionalityCategory, 'all'>;
  categoryLabel: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
  reflection: string;
  cceConnection: string;
  rotationClass: string;
}

export interface UnseenDimension {
  id: string;
  index: string;
  title: string;
  summary: string;
  whyItMatters: string;
}

export interface CourseReadingNote {
  id: string;
  author: string;
  year: string;
  title: string;
  source: string;
  keyIdea: string;
  ayaanConnection: string;
}

export type LensId = 'critical-literacy' | 'praxis' | 'positionality' | 'ethical-limits';

export interface CceLensAnalysis {
  id: LensId;
  label: string;
  shortTag: string;
  guidingQuestion: string;
  headline: string;
  thesis: string;
  evidencePoints: {
    label: string;
    detail: string;
  }[];
  keyTakeaway: string;
}

export interface EraContext {
  year: '1997' | '2026';
  label: string;
  distribution: string;
  politicalClimate: string;
  alienationSource: string;
  listenerExperience: string;
}

export type TrackId = 'fitter-happier' | 'electioneering' | 'no-surprises';

export interface TrackAnnotation {
  id: string;
  marker: string;
  title: string;
  category: string;
  dominantNarrative: string;
  criticalReading: string;
  cceFramework: string;
}

export interface TrackDossier {
  id: TrackId;
  trackNumber: string;
  title: string;
  duration: string;
  sideLabel: string;
  primaryLens: string;
  culturalWork: string[];
  summary: string;
  motifQuote: string;
  annotations: TrackAnnotation[];
}

export interface SynthesisNode {
  id: string;
  side: 'core1' | 'core2';
  index: string;
  label: string;
  subtitle: string;
}

export interface SynthesisEdge {
  id: string;
  core1Id: string;
  core2Id: string;
  connectionTheme: string;
  readingAnchor: string;
  headline: string;
  explanation: string;
}

export interface CceFrameworkRow {
  name: string;
  focusKeywords: string;
  appliedHere: 'Primary Lens' | 'Secondary Thread' | 'Future Inquiry';
  focusAndApplication: string;
}

export interface ReferenceItem {
  id: string;
  mla: string;
}

export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
}

export const OK_COMPUTER_COVER_IMAGE = assetUrl('assets/album/ok-computer-cover.jpg');
export const OK_COMPUTER_DOSSIER_IMAGE = assetUrl('assets/album/radiohead-logo.webp');

export const POSITIONALITY_PHOTOS: PositionalityPhotoItem[] = [
  {
    id: 'hometown-foothills',
    figureNumber: 'Photo 01',
    title: 'Hometown Foothills',
    highlighterTag: 'where I am from',
    category: 'hometown',
    categoryLabel: 'Hometown',
    imageSrc: assetUrl('assets/photos/hometown-foothills.jpg'),
    imageAlt: 'View overlooking the Crescenta Valley and Los Angeles mountain foothills framed by oak branches',
    caption: 'Crescenta Valley overlook in the Los Angeles area.',
    reflection:
      'I grew up in a mostly wealthy Asian American community in the Los Angeles area. That gave me access to good schools, resources, and an early path into math and computer science. Being upfront about that privilege helps me see what advantages I had and what blind spots I need to pay attention to.',
    cceConnection: 'Positionality & Privilege',
    rotationClass: '-rotate-1',
  },
  {
    id: 'running-crescenta-valley',
    figureNumber: 'Photo 02',
    title: 'Competitive Runner',
    highlighterTag: 'running & discipline',
    category: 'athletics',
    categoryLabel: 'Athletics',
    imageSrc: assetUrl('assets/photos/running-crescenta-valley.jpg'),
    imageAlt: 'Framed collage of Ayaan Hasan competing with the Crescenta Valley cross country and track team',
    caption: 'Crescenta Valley cross country and track team photos.',
    reflection:
      'Running cross country and track competitively in high school was a huge part of my life. Even though race times are individual, training every day with teammates taught me a lot about accountability and showing up for the people around you.',
    cceConnection: 'Teamwork & Community Support',
    rotationClass: 'rotate-1',
  },
  {
    id: 'community-friends',
    figureNumber: 'Photo 03',
    title: 'My Community',
    highlighterTag: 'who shaped me',
    category: 'community',
    categoryLabel: 'Community',
    imageSrc: assetUrl('assets/photos/community-friends.jpg'),
    imageAlt: 'Ayaan Hasan outdoors laughing with four close friends with arms around one another',
    caption: 'Close friends who had my back before I transferred to UCSD.',
    reflection:
      'My friends and family are a big reason I am who I am today. In CCE 110 we talk a lot about community as a concept, and for me this photo is what it actually looks like in real life.',
    cceConnection: 'Murthy · Community & Belonging',
    rotationClass: '-rotate-[0.8deg]',
  },
  {
    id: 'ucsd-bridge',
    figureNumber: 'Photo 04',
    title: 'Transferring to UCSD',
    highlighterTag: 'where I ended up',
    category: 'transfer',
    categoryLabel: 'Transfer & UCSD',
    imageSrc: assetUrl('assets/photos/ucsd-bridge.jpg'),
    imageAlt: 'Illuminated University of California San Diego bridge over highway light trails at night',
    caption: 'The UC San Diego bridge over the freeway at night.',
    reflection:
      'Coming in as a second-generation transfer student made me appreciate how much work and support it took to get here.',
    cceConnection: 'Transfer Student Perspective',
    rotationClass: 'rotate-[0.9deg]',
  },
  {
    id: 'ucsd-campus-night',
    figureNumber: 'Photo 05',
    title: 'Campus at Night',
    highlighterTag: 'new space to learn',
    category: 'transfer',
    categoryLabel: 'Transfer & UCSD',
    imageSrc: assetUrl('assets/photos/ucsd-campus-night.jpg'),
    imageAlt: 'Aerial night view of UC San Diego campus housing and illuminated Epstein Family Amphitheater',
    caption: 'Night view overlooking UC San Diego housing and the Epstein Family Amphitheater.',
    reflection:
      'Transferring comes with real academic and personal adjustments, but I am glad to be at UCSD studying what I actually care about. CCE 110 also pushed me to think about how what I study connects to people outside campus.',
    cceConnection: 'Campus Belonging',
    rotationClass: '-rotate-[0.6deg]',
  },
  {
    id: 'computer-graphics-exhibit',
    figureNumber: 'Photo 06',
    title: 'Math & Computer Science',
    highlighterTag: 'how I see tech',
    category: 'stem',
    categoryLabel: 'Math & CS',
    imageSrc: assetUrl('assets/photos/computer-graphics-exhibit.jpg'),
    imageAlt: 'Museum exhibit displaying a 2002 Nvidia GeForce4 graphics card titled Seeing the world with computer graphics',
    caption: 'Museum display of a 2002 Nvidia GeForce4 graphics card: "Seeing the world with computer graphics."',
    reflection:
      'As a Math & CS major graduating in 2028, I genuinely enjoy how computing works and what it can build. Taking CCE 110 made me pair that technical interest with bigger questions about who builds tech, who profits from it, and who gets left out.',
    cceConnection: 'Kimmerer · Ways of Knowing in STEM',
    rotationClass: 'rotate-[0.7deg]',
  },
];

export const UNSEEN_DIMENSIONS: UnseenDimension[] = [
  {
    id: 'adhd-post-18',
    index: '01',
    title: 'ADHD Diagnosed After Turning 18',
    summary:
      'Getting diagnosed with ADHD as an adult changed how I think about focus, burnout, and what school and work expect from you.',
    whyItMatters:
      'A lot of people still dismiss ADHD as not being a real mental health issue. Going through that makes it hard to buy into rigid expectations of productivity, which is a big reason Radiohead\'s "Fitter Happier" stood out to me in Core 2.',
  },
  {
    id: 'wealth-spectrum',
    index: '02',
    title: 'Both Sides of the Wealth Spectrum',
    summary:
      'Growing up with divorced parents in completely different financial situations gave me firsthand experience across class lines.',
    whyItMatters:
      'Even though I grew up with real privilege and access to resources, seeing two totally different household incomes up close made me skeptical of simple stories about upward mobility and economic growth.',
  },
  {
    id: 'second-gen-transfer',
    index: '03',
    title: 'Second-Generation Transfer Student',
    summary:
      'Education has always been a big priority in my life, leading to transferring to UCSD as a Math & CS major.',
    whyItMatters:
      'Being a second-generation student made me see college as something shaped by my whole family and support system, not just an individual achievement.',
  },
];

export const COURSE_READINGS: CourseReadingNote[] = [
  {
    id: 'murthy',
    author: 'Vivek H. Murthy',
    year: '2025',
    title: 'My Parting Prescription for America',
    source: 'Office of the U.S. Surgeon General',
    keyIdea:
      'Focuses on how real community, relationships, and showing up for other people matter for both individual health and society as a whole.',
    ayaanConnection:
      'This reading clicked with me right away because my friends, teammates, and family are the main reason I am who I am today. It made me want to give back and stay involved instead of getting isolated.',
  },
  {
    id: 'kimmerer',
    author: 'Robin Wall Kimmerer',
    year: '2013',
    title: 'Asters and Goldenrod',
    source: 'Braiding Sweetgrass',
    keyIdea:
      'Shows that scientific study and personal background can work together, and that who you are affects the questions you ask in your field.',
    ayaanConnection:
      'Similar to how Kimmerer talks about studying plants, my background gives me my own perspective on Math & CS. My reasons for choosing this major and what I care about in tech aren\'t necessarily the same as everyone else\'s.',
  },
];

export const ARTIFACT_ACCESSION = {
  title: 'OK Computer',
  creator: 'Radiohead (five white, middle-class English musicians)',
  releaseYear: '1997',
  label: 'Parlophone / Capitol Records (Third Studio Album)',
  originalMedium: 'CD & Vinyl',
  currentCirculation: 'Spotify, YouTube, and vinyl reissues',
  audience: 'Rock listeners and anyone dealing with modern burnout and alienation',
  mainTheme: 'Music as social critique & questioning corporate culture',
};

export const ERA_CONTEXTS: Record<'1997' | '2026', EraContext> = {
  '1997': {
    year: '1997',
    label: '1997 Release',
    distribution: 'Mainly spread through CDs, vinyl records, radio, and physical record stores.',
    politicalClimate:
      'Came out while big corporations were merging and consolidating in late-1990s Britain and the West, alongside growing pushback against corporate power.',
    alienationSource:
      'Commuting, corporate wellness slogans, repetitive work, and pressure to fit into mainstream consumer culture.',
    listenerExperience:
      'Listeners heard it as a pushback against mainstream rock and 1990s political complacency, picking up on specific British references from that time.',
  },
  '2026': {
    year: '2026',
    label: '2026 Listening',
    distribution: 'Available instantly on Spotify and YouTube, where algorithms decide a lot of what people hear.',
    politicalClimate:
      'Massive tech and media corporations now shape attention, work, and everyday conversation through personalized feeds.',
    alienationSource:
      'Algorithmic feeds replacing organic discovery, constant consumerism wearing down real friendships, and burnout dressed up as self-improvement.',
    listenerExperience:
      'Listening as a UCSD student in 2026, I miss some of the 1990s UK political references, but the album\'s warnings about modern capitalism feel even more relevant now.',
  },
};

export const CCE_LENS_ANALYSES: CceLensAnalysis[] = [
  {
    id: 'critical-literacy',
    label: 'Critical Literacy',
    shortTag: 'What mainstream ideas the album challenges',
    guidingQuestion: 'What dominant narratives does the artifact challenge, and what does it leave out?',
    headline: 'Questioning the promise of corporate upward mobility',
    thesis:
      'Using critical literacy, OK Computer pushes back against the common idea that economic growth and fitting into corporate life automatically lead to happiness.',
    evidencePoints: [
      {
        label: 'Pushing back on wellness slogans',
        detail:
          'In "Fitter Happier," a robotic voice lists corporate-friendly lifestyle goals while describing a slow mental breakdown, pointing to work pressures people rarely talk about openly.',
      },
      {
        label: 'The downside of growth',
        detail:
          'Coming out during a wave of corporate mergers, the album echoes arguments that economic growth often comes with worker exploitation and less real human connection.',
      },
      {
        label: 'Still relevant in 2026',
        detail:
          'Even today, when social feeds try to make everything smooth and easy to consume, the album intentionally stays uncomfortable and forces listeners to pay attention.',
      },
    ],
    keyTakeaway:
      'Critical Literacy looks past the surface of an artifact to examine the default story society tells about a topic and how the work pushes back against it.',
  },
  {
    id: 'praxis',
    label: 'Praxis',
    shortTag: 'Turning reflection into questioning power',
    guidingQuestion: 'How do reflection, communication, relationship, and action come together?',
    headline: 'Turning private burnout into shared awareness',
    thesis:
      'Looking at the album through praxis shows how reflecting on the lyrics helps listeners move from feeling burned out alone to questioning the corporations and political systems behind it.',
    evidencePoints: [
      {
        label: 'Bringing listeners together',
        detail:
          'By putting everyday anxiety and alienation into music, OK Computer connects people who might otherwise feel like they are dealing with it by themselves.',
      },
      {
        label: 'Questioning institutions',
        detail:
          'Songs like "No Surprises" and "Electioneering" tie daily exhaustion directly to political spin and corporate power instead of treating burnout as just a personal flaw.',
      },
      {
        label: 'Imagining something better',
        detail:
          'The album doesn\'t only complain about modern life. It also points toward wanting a future where consumerism isn\'t in charge of human relationships.',
      },
    ],
    keyTakeaway:
      'Praxis goes beyond explaining what an artifact means to look at what it actually does, whether that means warning people, bringing listeners together, questioning power, or imagining a different future.',
  },
  {
    id: 'positionality',
    label: 'Positionality',
    shortTag: 'How my background shapes what I hear',
    guidingQuestion: 'How does my relationship to the artifact shape what I notice and what I might miss?',
    headline: 'Listening to a 1997 UK album as a UCSD student in 2026',
    thesis:
      'My background as a 2026 Math & CS student in California lets me notice things in OK Computer that listeners in 1997 couldn\'t have seen yet, while also putting real limits on what I can fully understand.',
    evidencePoints: [
      {
        label: 'What I notice easily',
        detail:
          'Growing up around algorithmic platforms and seeing both sides of the wealth spectrum makes the album\'s points about consumerism, automation, and burnout jump out right away.',
      },
      {
        label: 'What I miss',
        detail:
          'Because I didn\'t live in Britain in 1997 and don\'t follow late-90s UK politics closely, some of the local political and cultural references go over my head.',
      },
      {
        label: 'Connecting back to Core 1',
        detail:
          'Being upfront about where I am coming from makes the analysis more honest instead of pretending to have an all-knowing perspective.',
      },
    ],
    keyTakeaway:
      'Connecting Core 1 Positionality to Core 2 clarifies both what personal experience makes easier to notice and what historical or local context remains outside a listener\'s firsthand knowledge.',
  },
  {
    id: 'ethical-limits',
    label: 'Limits & Ethical Cautions',
    shortTag: 'Whose voices are missing',
    guidingQuestion: 'Whose perspective is missing, what claims should I avoid, and what else is needed?',
    headline: 'Why an album by five white, middle-class musicians isn\'t the whole picture',
    thesis:
      'Even though OK Computer does a good job calling out modern alienation, it has real limits and shouldn\'t be treated on its own as a complete framework for social justice.',
    evidencePoints: [
      {
        label: 'Missing marginalized voices',
        detail:
          'Radiohead is five white, middle-class English guys. The album doesn\'t speak from the lived experience of marginalized communities who bear the worst of corporate exploitation.',
      },
      {
        label: 'Not overstating what music can do',
        detail:
          'A rock album can raise awareness and name frustrations, but it doesn\'t replace grassroots organizing, mutual aid, or listening to people directly affected by these systems.',
      },
      {
        label: 'What needs to come next',
        detail:
          'To actually understand these issues deeply, cultural artifacts like this have to be paired with direct community knowledge and people doing real organizing work.',
      },
    ],
    keyTakeaway:
      'Naming the limits of an artifact and being upfront about whose perspectives are missing keeps the analysis honest and shows where direct community voices are still needed.',
  },
];

export const TRACK_DOSSIERS: TrackDossier[] = [
  {
    id: 'fitter-happier',
    trackNumber: '07',
    title: 'Fitter Happier',
    duration: '01:57',
    sideLabel: 'Track 07 · Interlude',
    primaryLens: 'Critical Literacy',
    culturalWork: ['Warns', 'Exposes', 'Questions'],
    summary:
      'A synthetic voice reads through a checklist of "healthy," corporate-approved habits while quietly describing a mental breakdown.',
    motifQuote:
      'A checklist of being "productive" and well-behaved that slowly turns bleak as it goes on.',
    annotations: [
      {
        id: 'fh-1',
        marker: '01',
        title: 'Wellness Slogans as Pressure',
        category: 'Mainstream Narrative',
        dominantNarrative:
          'Corporate culture often treats burnout as a personal problem that can be fixed with better habits, routines, and self-care.',
        criticalReading:
          'Having a flat computer voice read off wellness advice shows how "self-improvement" slogans can hide exhausting modern work conditions.',
        cceFramework: 'Critical Literacy',
      },
      {
        id: 'fh-2',
        marker: '02',
        title: 'The Myth of Upward Mobility',
        category: 'Systemic Critique',
        dominantNarrative:
          'Following every rule, staying productive, and buying the right things is supposed to lead to security and happiness.',
        criticalReading:
          'The narrator falls apart mentally even while following all the rules on the checklist, showing the gap between looking successful and actually being okay.',
        cceFramework: 'Critical Literacy · Positionality',
      },
      {
        id: 'fh-3',
        marker: '03',
        title: 'Robotic Voice, Real Isolation',
        category: 'Form & Style',
        dominantNarrative:
          'More efficiency and automation automatically make daily life better.',
        criticalReading:
          'Using a synthetic, computer voice instead of a human singer makes the alienation audible. The person starts sounding like a machine.',
        cceFramework: 'Praxis · Critical Literacy',
      },
    ],
  },
  {
    id: 'electioneering',
    trackNumber: '08',
    title: 'Electioneering',
    duration: '03:50',
    sideLabel: 'Track 08',
    primaryLens: 'Praxis',
    culturalWork: ['Questions', 'Challenges', 'Pushes Back'],
    summary:
      'A loud, restless track about political spin and corporate lobbying, calling out how campaign promises and profit motives blur together.',
    motifQuote:
      'Strips political talk down to empty promises and asks listeners to look at who actually benefits.',
    annotations: [
      {
        id: 'el-1',
        marker: '01',
        title: 'Corporate Mergers & Politics',
        category: '1997 Context',
        dominantNarrative:
          'Political campaigns and big business growth naturally work out in the public\'s best interest.',
        criticalReading:
          'Written as major corporations were consolidating in the late 1990s, the song calls out how political messaging often protects corporate interests.',
        cceFramework: 'Praxis · Institutional Power',
      },
      {
        id: 'el-2',
        marker: '02',
        title: 'From Listening to Questioning',
        category: 'Praxis',
        dominantNarrative:
          'Rock music is just background entertainment with nothing to do with politics or community.',
        criticalReading:
          'Putting frustration with politics and corporations into a song pushes listeners to stop taking official talking points at face value.',
        cceFramework: 'Praxis',
      },
      {
        id: 'el-3',
        marker: '03',
        title: 'Knowing What I Don\'t Know',
        category: 'Positionality',
        dominantNarrative:
          'Anyone listening to a political song automatically catches every reference in it.',
        criticalReading:
          'Because I didn\'t grow up in 1997 Britain, I know I miss specific UK election references in this track, and it\'s important to say that upfront.',
        cceFramework: 'Positionality · Ethical Cautions',
      },
    ],
  },
  {
    id: 'no-surprises',
    trackNumber: '10',
    title: 'No Surprises',
    duration: '03:48',
    sideLabel: 'Track 10',
    primaryLens: 'Praxis & Ethical Limits',
    culturalWork: ['Unites', 'Warns', 'Imagines'],
    summary:
      'Sounds like a soft lullaby on the surface, but the lyrics are about a draining job, numb routine, and frustration with an indifferent government.',
    motifQuote:
      'A gentle melody paired with quiet exhaustion, showing how easily routine can make people numb.',
    annotations: [
      {
        id: 'ns-1',
        marker: '01',
        title: 'Comfort That Masks Exhaustion',
        category: 'Sound vs. Lyrics',
        dominantNarrative:
          'A quiet, predictable suburban routine with zero friction is the goal everyone should chase.',
        criticalReading:
          'The sweet, sleepy sound clashes on purpose with lyrics about soul-draining work, showing how comfort and routine can dull pushback.',
        cceFramework: 'Critical Literacy',
      },
      {
        id: 'ns-2',
        marker: '02',
        title: 'Feeling Less Alone in Burnout',
        category: 'Community',
        dominantNarrative:
          'Burnout and feeling disconnected are treated as private issues to deal with quietly.',
        criticalReading:
          'Saying that exhaustion out loud brings listeners together and helps people see that a lot of this stress comes from the system, not just themselves.',
        cceFramework: 'Praxis · Community',
      },
      {
        id: 'ns-3',
        marker: '03',
        title: 'Where the Song Stops Short',
        category: 'Ethical Limits',
        dominantNarrative:
          'A single famous protest song tells the whole story of economic exploitation.',
        criticalReading:
          'Even though the song captures burnout well, five white middle-class British musicians still don\'t represent the marginalized workers hit hardest by corporate exploitation.',
        cceFramework: 'Limits & Ethical Cautions',
      },
    ],
  },
];

export const CORE1_NODES: SynthesisNode[] = [
  {
    id: 'c1-math-cs',
    side: 'core1',
    index: 'A1',
    label: 'Math & CS Major (Class of 2028)',
    subtitle: 'Technical background paired with Kimmerer\'s essay on different perspectives in STEM',
  },
  {
    id: 'c1-wealth',
    side: 'core1',
    index: 'A2',
    label: 'Privilege & Both Sides of the Wealth Spectrum',
    subtitle: 'Wealthy LA hometown resources alongside divorced parents in very different financial situations',
  },
  {
    id: 'c1-adhd',
    side: 'core1',
    index: 'A3',
    label: 'ADHD Diagnosed After Turning 18',
    subtitle: 'Dealing with a condition people often dismiss inside rigid academic expectations',
  },
  {
    id: 'c1-community',
    side: 'core1',
    index: 'A4',
    label: 'Friends, Running Team & Second-Gen Roots',
    subtitle: 'Shaped by real community support (Murthy) and transferring to UCSD',
  },
];

export const CORE2_NODES: SynthesisNode[] = [
  {
    id: 'c2-algorithms',
    side: 'core2',
    index: 'B1',
    label: 'Algorithmic Feeds & Consumerism',
    subtitle: 'Hearing a 1997 anti-corporate album inside 2026 streaming platforms',
  },
  {
    id: 'c2-mobility',
    side: 'core2',
    index: 'B2',
    label: 'Upward Mobility & Corporate Power',
    subtitle: 'Questioning mainstream economic narratives in Electioneering & No Surprises',
  },
  {
    id: 'c2-wellness',
    side: 'core2',
    index: 'B3',
    label: 'Wellness Slogans vs. Burnout',
    subtitle: 'The mental breakdown underneath the checklist in Fitter Happier',
  },
  {
    id: 'c2-connection',
    side: 'core2',
    index: 'B4',
    label: 'Human Connection & Missing Voices',
    subtitle: 'How the album brings listeners together while still leaving out marginalized perspectives',
  },
];

export const SYNTHESIS_EDGES: SynthesisEdge[] = [
  {
    id: 'edge-1',
    core1Id: 'c1-math-cs',
    core2Id: 'c2-algorithms',
    connectionTheme: 'STEM & Critical Literacy',
    readingAnchor: 'Robin Wall Kimmerer · "Asters and Goldenrod"',
    headline: 'Studying Math & CS changes how I hear the album\'s warnings about tech',
    explanation:
      'Since I\'m a Math & CS major, I know recommendation algorithms aren\'t neutral. People design them with specific goals in mind, usually to keep you scrolling or buying. Thinking about that alongside Kimmerer\'s essay made OK Computer stand out even more to me, because even in 1997 the album was already calling out how consumerism and tech can get in the way of real connection.',
  },
  {
    id: 'edge-2',
    core1Id: 'c1-wealth',
    core2Id: 'c2-mobility',
    connectionTheme: 'Class Perspective',
    readingAnchor: 'CCE 110 · Critical Literacy',
    headline: 'Seeing both sides of the wealth spectrum made me skeptical of upward mobility myths',
    explanation:
      'Growing up with privileged community resources while having divorced parents in completely different financial situations gave me a real look at class inequality. That background directly shaped how I read Radiohead\'s pushback against corporate consolidation and economic growth narratives.',
  },
  {
    id: 'edge-3',
    core1Id: 'c1-wealth',
    core2Id: 'c2-connection',
    connectionTheme: 'Privilege & Ethical Limits',
    readingAnchor: 'CCE 110 · Step 5 Ethical Cautions',
    headline: 'Being honest about my own privilege helped me spot the album\'s blind spots',
    explanation:
      'Naming my own advantages in Core 1 made it much easier to look honestly at an album I really like in Core 2. Even though OK Computer critiques corporate power well, five white, middle-class musicians still can\'t speak for marginalized communities who face the worst of economic exploitation.',
  },
  {
    id: 'edge-4',
    core1Id: 'c1-adhd',
    core2Id: 'c2-wellness',
    connectionTheme: 'Burnout & Productivity',
    readingAnchor: 'CCE 110 · Critical Literacy & Praxis',
    headline: 'Getting diagnosed with ADHD after 18 made "Fitter Happier" hit differently',
    explanation:
      'Dealing with late-diagnosed ADHD, which a lot of people still brush off, shows how rigid expectations of productivity ignore what people are actually going through mentally. That experience is a big reason "Fitter Happier" stood out to me so strongly.',
  },
  {
    id: 'edge-5',
    core1Id: 'c1-community',
    core2Id: 'c2-connection',
    connectionTheme: 'Community & Belonging',
    readingAnchor: 'Vivek Murthy · "My Parting Prescription for America"',
    headline: 'My own community is why the album\'s focus on human connection stood out',
    explanation:
      'In Core 1, I wrote about how my friends, family, and Crescenta Valley running teammates made me who I am, which lined up closely with Murthy\'s essay. In Core 2, that same value is what drew me to OK Computer\'s pushback against consumerism replacing genuine connection.',
  },
  {
    id: 'edge-6',
    core1Id: 'c1-math-cs',
    core2Id: 'c2-wellness',
    connectionTheme: 'Tech Culture & Burnout',
    readingAnchor: 'Robin Wall Kimmerer · "Asters and Goldenrod"',
    headline: 'Not letting productivity metrics define everything in a STEM major',
    explanation:
      'In competitive STEM classes, it\'s easy to start treating yourself like a set of grades and outputs. Connecting my Core 1 reflection on why I chose Math & CS to the monotonous recitation in "Fitter Happier" is a good reminder to keep people ahead of pure optimization.',
  },
];

export const CCE_FRAMEWORKS: CceFrameworkRow[] = [
  {
    name: 'Critical Literacy',
    focusKeywords: 'Representation, audience, omissions, dominant narratives, counter-stories',
    appliedHere: 'Primary Lens',
    focusAndApplication:
      'Examines the mainstream narratives an artifact challenges, such as corporate wellness culture in "Fitter Happier," alongside the perspectives it leaves out.',
  },
  {
    name: 'Praxis',
    focusKeywords: 'Reflection, communication, relationship, and action together',
    appliedHere: 'Primary Lens',
    focusAndApplication:
      'Connects reflection, communication, and action by tracing how engaging with an artifact can build shared awareness and question institutional power.',
  },
  {
    name: 'Positionality',
    focusKeywords: 'Researcher relationship to the artifact and limits of interpretation',
    appliedHere: 'Primary Lens',
    focusAndApplication:
      'Ties personal background directly to analysis, clarifying both what a listener\'s perspective highlights and what historical or cultural context remains outside their experience.',
  },
  {
    name: 'Black Epistemologies',
    focusKeywords: 'Lived experience, memory, storytelling, relational knowledge, resistance, care, collective survival',
    appliedHere: 'Secondary Thread',
    focusAndApplication:
      'Centers lived experience, memory, and storytelling as valid forms of knowledge, highlighting where white or middle-class media omits marginalized communities.',
  },
  {
    name: 'Participatory Action Research (PAR)',
    focusKeywords: 'Participation, shared knowledge, power, community-defined questions, accountability',
    appliedHere: 'Future Inquiry',
    focusAndApplication:
      'Focuses on whether cultural work invites shared participation and community-defined questions rather than speaking from a distance.',
  },
  {
    name: 'Asset-Based Community Development (ABCD)',
    focusKeywords: 'Assets, capacities, relationships, existing community responses',
    appliedHere: 'Future Inquiry',
    focusAndApplication:
      'Shifts attention beyond systemic problems alone to recognize the mutual aid, local organizing, and community strengths that already exist.',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    id: 'ref-murthy',
    mla: 'Murthy, Vivek H. "My Parting Prescription for America." Office of the U.S. Surgeon General, U.S. Department of Health and Human Services, 7 Jan. 2025.',
  },
  {
    id: 'ref-kimmerer',
    mla: 'Kimmerer, Robin Wall. "Asters and Goldenrod." Braiding Sweetgrass: Indigenous Wisdom, Scientific Knowledge, and the Teachings of Plants, Milkweed Editions, 2013, pp. 39–47.',
  },
  {
    id: 'ref-radiohead',
    mla: 'Radiohead. OK Computer. Parlophone / Capitol Records, 1997.',
  },
  {
    id: 'ref-cas',
    mla: 'CAS. “The Story of Radiohead ‘OK Computer.’” Classic Album Sundays, 15 May 2017, classicalbumsundays.com/album-of-the-month-radiohead-ok-computer/.',
  },
];
