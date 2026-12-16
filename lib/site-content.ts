export type ContentImage = { url: string; alt?: string }

export type FeatureCard = { number: string; title: string; body: string; image?: ContentImage }

export type MarketingPageContent = {
  slug: string
  seoTitle?: string
  seoDescription?: string
  seoImageUrl?: string
  eyebrow: string
  heroTitle: string
  heroAccent: string
  heroSummary: string
  heroImage?: ContentImage
  introLabel: string
  introTitle: string
  introAccent: string
  introBody: string[]
  featureLabel: string
  featureTitle: string
  featureAccent: string
  cards: FeatureCard[]
  panelLabel: string
  panelTitle: string
  panelAccent: string
  panelHeading: string
  panelBody: string
  panelItems: FeatureCard[]
  resources?: { label: string; href: string }[]
  teamLabel?: string
  teamTitle?: string
  teamAccent?: string
  cta: string
  ctaAccent: string
  ctaHref: string
  ctaLabel: string
}

export const marketingPages: Record<string, MarketingPageContent> = {
  'about-us': {
    slug: 'about-us',
    seoDescription: 'Learn about the history, teaching and values of G.D. International School in Aliganj, Etah.',
    eyebrow: 'About G.D. International School',
    heroTitle: 'Our school in',
    heroAccent: 'Aliganj, Etah.',
    heroSummary: 'Since 2020, G.D. International School has brought families together around a shared goal of helping children think independently and care for others.',
    introLabel: 'Our story',
    introTitle: 'Where we',
    introAccent: 'began.',
    introBody: [
      'Gyan Devi Shiksha Samiti runs G.D. International School on Hatsari Road in Aliganj. The school follows the CBSE curriculum.',
      'In the classroom, we encourage children to ask questions and explain their thinking. Through art, sport and house activities, they practise working with others.',
    ],
    featureLabel: 'Our values',
    featureTitle: 'What we ask',
    featureAccent: 'of each other.',
    cards: [
      { number: '01 / CURIOSITY', title: 'Ask why', body: 'We welcome questions, especially when two students have found different ways to solve the same problem.' },
      { number: '02 / RESPECT', title: 'Listen closely', body: 'We ask students to hear another point of view before explaining their own.' },
      { number: '03 / RESPONSIBILITY', title: 'Do your part', body: 'Taking care of shared materials and following through on a team task are everyday ways to build trust.' },
    ],
    panelLabel: 'For families',
    panelTitle: 'Getting to',
    panelAccent: 'know GDIS.',
    panelHeading: 'Planning your first visit',
    panelBody: 'Call the office before visiting. Tell us which class you are considering so we can help you plan the conversation.',
    panelItems: [
      { number: '', title: 'Teaching', body: 'Ask how students practise new skills and receive feedback.' },
      { number: '', title: 'Campus', body: 'Ask to see the spaces your child would use.' },
      { number: '', title: 'Student life', body: 'Find out about the four houses, sports and creative activities.' },
      { number: '', title: 'Admissions', body: 'Confirm available places, dates and the documents you need.' },
    ],
    resources: [{ label: 'School disclosures and certificates', href: 'https://gdinternationalschoolaliganj.in/index.php/mandatory-disclosure' }],
    cta: 'Ready to explore', ctaAccent: 'the campus?', ctaHref: '/facilities', ctaLabel: 'View facilities',
  },
  faculty: {
    slug: 'faculty',
    seoDescription: 'Meet the teaching team at GDIS and learn how to discuss your child’s progress with the school.',
    eyebrow: 'Faculty at GDIS',
    heroTitle: 'The teachers behind',
    heroAccent: 'each school day.',
    heroSummary: 'From the first question in a lesson to feedback on a project, teachers help students see what they understand and where they need more practice.',
    introLabel: 'Working with families',
    introTitle: 'A conversation',
    introAccent: 'about progress.',
    introBody: [
      'Your child’s class teacher is a good starting point for questions about school routines, friendships and learning habits. A subject teacher can help with a particular topic or assignment.',
      'Share what you notice at home, including the small successes. Perhaps your child has started reading aloud to a younger sibling but still finds it hard to retell a story. Ask the teacher what they notice during reading time in class.',
      'Together, choose one thing to try for a week. After reading a story, for example, ask your child to describe their favourite part and explain why they chose it. At your next conversation, share what got easier and where your child still needed help.',
      'To arrange a conversation, contact the school office with your child’s class and the topic you would like to discuss.',
    ],
    featureLabel: 'In the classroom',
    featureTitle: 'How teachers',
    featureAccent: 'support learning.',
    cards: [
      { number: '01 / EXPLAIN', title: 'Start with an example', body: 'A familiar situation gives students a way into a new idea.' },
      { number: '02 / PRACTISE', title: 'Try another approach', body: 'Students work through problems and compare different ways of reaching an answer.' },
      { number: '03 / REVIEW', title: 'Use feedback', body: 'Looking back at an assignment helps a child identify a specific skill to practise next.' },
    ],
    teamLabel: 'Faculty directory', teamTitle: 'Meet our', teamAccent: 'teachers.',
    panelLabel: 'Parent meetings',
    panelTitle: 'Questions to',
    panelAccent: 'bring along.',
    panelHeading: 'Start with a piece of work',
    panelBody: 'A recent assignment or a question your child brought home can help make a meeting more useful.',
    panelItems: [
      { number: '', title: 'Strengths', body: 'What does my child do independently?' },
      { number: '', title: 'Practice', body: 'Which skill would help most right now?' },
      { number: '', title: 'At home', body: 'What short activity could we try together?' },
      { number: '', title: 'Follow-up', body: 'How will we know when to move on?' },
    ],
    cta: 'Want to speak with', ctaAccent: 'a teacher?', ctaHref: '/contact', ctaLabel: 'Contact the office',
  },
  student: {
    slug: 'student',
    seoDescription: 'Explore the four school houses, sports and creative activities at G.D. International School.',
    eyebrow: 'Student life at GDIS',
    heroTitle: 'Beyond the',
    heroAccent: 'classroom.',
    heroSummary: 'A team game, a shared project or a house activity can be the first place a new student makes a friend.',
    introLabel: 'School activities',
    introTitle: 'Finding a',
    introAccent: 'place to join in.',
    introBody: [
      'Some children enjoy taking the lead. Others prefer to draw, plan or help a teammate. School activities give them different ways to contribute.',
      'Ask the class teacher which activities are available this term and what your child needs to bring. Check school notices for event dates and updates.',
    ],
    featureLabel: 'Taking part',
    featureTitle: 'Activities at',
    featureAccent: 'school.',
    cards: [
      { number: '01 / SPORT', title: 'Team games', body: 'Players learn to share responsibility, follow the rules and support one another through wins and losses.' },
      { number: '02 / ART', title: 'Creative work', body: 'Drawing, making and presenting work give students a way to share an idea in their own style.' },
      { number: '03 / PROJECTS', title: 'Working together', body: 'Students practise dividing a task, hearing different opinions and presenting what they have learned.' },
    ],
    panelLabel: 'House activities',
    panelTitle: 'Our four', panelAccent: 'houses.',
    panelHeading: 'The house system',
    panelBody: 'These are the four houses at GDIS. Your class teacher can confirm your child’s house and upcoming activities.',
    panelItems: ['Indraprastha', 'Nalanda', 'Takshashila', 'Patanjali'].map(title => ({ number: '', title, body: '' })),
    resources: [{ label: 'Check events and notices', href: '/notices' }],
    cta: 'See student life', ctaAccent: 'in pictures.', ctaHref: '/gallery', ctaLabel: 'Open the gallery',
  },
  'entrance-exam': {
    slug: 'entrance-exam',
    seoDescription: 'Find the GDIS entrance syllabus and a checklist for confirming the assessment date, format and documents.',
    eyebrow: 'Entrance exam',
    heroTitle: 'Preparing for the',
    heroAccent: 'entrance exam.',
    heroSummary: 'Start with the class your child is applying for. Check the syllabus for that class and confirm the assessment arrangements with the school office.',
    introLabel: 'Before you register',
    introTitle: 'Check the class', introAccent: 'and session.',
    introBody: [
      'Ask whether an assessment is needed for your child’s class. Confirm the application deadline, exam date and reporting time before making travel plans.',
      'The syllabus below is for the 2026–27 session. If you are applying for another year, ask the school for the current version.',
    ],
    featureLabel: 'Preparation',
    featureTitle: 'A plan for', featureAccent: 'revision.',
    cards: [
      { number: '01 / CHECK', title: 'Find the right section', body: 'Use the class your child is applying to when you look up subjects and topics.' },
      { number: '02 / REVIEW', title: 'Start with familiar work', body: 'Use school notebooks to revisit a topic, then ask your child to explain it in their own words.' },
      { number: '03 / PRACTISE', title: 'Keep sessions short', body: 'Try a few questions at a time. Pause to discuss anything that feels difficult.' },
    ],
    panelLabel: 'Exam day',
    panelTitle: 'Before leaving', panelAccent: 'home.',
    panelHeading: 'Confirm with the office',
    panelBody: 'Use the instructions issued for your child’s assessment. Check any last-minute updates before travelling.',
    panelItems: [
      { number: '', title: 'Time and place', body: 'Confirm the reporting time, entrance and collection point.' },
      { number: '', title: 'Format', body: 'Ask about the subjects, duration and type of assessment.' },
      { number: '', title: 'What to carry', body: 'Check which documents and stationery are required.' },
      { number: '', title: 'Results', body: 'Ask when and how the school will share the outcome.' },
    ],
    resources: [{ label: 'Entrance syllabus 2026–27 (PDF)', href: 'https://gdinternationalschoolaliganj.in/assets/pdf/Entrance-Syllabus-2026-27.pdf' }],
    cta: 'Questions about', ctaAccent: 'the exam?', ctaHref: '/contact', ctaLabel: 'Contact the school',
  },
  facilities: {
    slug: 'facilities',
    seoTitle: 'Campus facilities',
    seoDescription: 'Explore classrooms, laboratories and campus facilities at G.D. International School on Hatsari Road in Aliganj.',
    eyebrow: 'Campus facilities',
    heroTitle: 'Inside our', heroAccent: 'campus.',
    heroSummary: 'Explore the spaces where children learn on Hatsari Road, Aliganj, and plan what you would like to see on a school visit.',
    introLabel: 'The school grounds',
    introTitle: 'A closer look', introAccent: 'at GDIS.',
    introBody: [
      'The school occupies 6,100 square metres in Aliganj. Classrooms and laboratories give students space for both daily lessons and practical work.',
      'The figures below come from the school’s public disclosure. For arrangements specific to your child’s class, speak to the office before visiting.',
    ],
    resources: [
      { label: 'Campus gallery', href: '/gallery' },
      { label: 'School infrastructure disclosure (PDF)', href: 'https://gdinternationalschoolaliganj.in/index.php/mandatory-disclosure/document/25' },
    ],
    featureLabel: 'Campus at a glance',
    featureTitle: 'Spaces for', featureAccent: 'learning.',
    cards: [
      { number: '01 / CLASSROOMS', title: '38 classrooms', body: 'The school lists 50 square metres per classroom. During a visit, ask to see the seating and learning materials for your child’s class.' },
      { number: '02 / PRACTICAL WORK', title: '8 laboratories', body: 'The laboratory count includes computer labs. Ask which practical sessions are available for your child’s year group.' },
      { number: '03 / TECHNOLOGY', title: 'Internet access', body: 'The campus has an internet connection. Teachers can explain how students use digital resources in lessons.' },
    ],
    panelLabel: 'Campus visits',
    panelTitle: 'Plan your', panelAccent: 'visit.',
    panelHeading: 'Before you come to campus',
    panelBody: 'Contact the office to agree on a time. Mention the class you are considering and the facilities you would like to see.',
    panelItems: [
      { number: '', title: 'Classrooms', body: 'Ask where your child would spend most of the day.' },
      { number: '', title: 'Practical lessons', body: 'Ask how students use the laboratories.' },
      { number: '', title: 'Arrival and pickup', body: 'Check where families should meet students.' },
      { number: '', title: 'Access needs', body: 'Discuss any specific arrangements your child needs before the visit.' },
    ],
    cta: 'Would you like to', ctaAccent: 'visit GDIS?', ctaHref: '/contact', ctaLabel: 'Arrange a visit',
  },
}
