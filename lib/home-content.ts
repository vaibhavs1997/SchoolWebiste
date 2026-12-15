import { communityPhotos } from '@/lib/school-photos'

export type HomeHeroSlide = {
  image: string
  alt?: string
  heading?: string
  description?: string
}

export type HomeHeroStat = {
  label: string
  value: string
}

export const homeSections = {
  shortcuts: 'Parent quick links',
  messages: 'Leadership messages',
  updates: 'Notices and campus gallery',
  viewpoint: 'School introduction',
  explore: 'Explore cards',
  admissions: 'Admissions invitation',
}
export type HomeSection = keyof typeof homeSections
export type ParentLink = { label: string } & (
  | { action: 'call' | 'directions' }
  | { action: 'page'; href: string }
)
type SectionHeading = { label: string; title: string; accent: string }

export type HomeContent = {
  sectionOrder: HomeSection[]
  parentLabel: string
  parentLinks: ParentLink[]
  explore: SectionHeading & { linkLabel: string }
  admissions: SectionHeading & { body: string; buttonLabel: string; href: string }
  readLabel: string
  closeLabel: string
  scrollLabel: string
  seoTitle?: string
  seoDescription?: string
  heroEyebrow: string
  heroSlides: HomeHeroSlide[]
  primaryCtaLabel: string
  primaryCtaHref: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  heroStats: HomeHeroStat[]
  leadership: LeadershipContent
  principal: PrincipalContent
  notice: HomeNoticeContent
  community: CommunityContent
  viewpoint: ViewpointContent
  highlights: HomeHighlight[]
}

export type LeadershipContent = {
  summary?: string
  label: string
  title: string
  accent: string
  image: string
  imageAlt: string
  paragraphs: string[]
  signoff: string
  name: string
  role: string
}

export type PrincipalContent = {
  summary?: string
  label: string
  title: string
  accent: string
  mission: string
  quoteLead: string
  quote: string
  image: string
  imageAlt: string
  leftParagraphs: string[]
  rightParagraphs: string[]
  signoff: string
  name: string
  qualifications: string
}

export type HomeNoticeContent = {
  label: string
  noticesTab: string
  eventsTab: string
  emptyNotices: string
  emptyEvents: string
  unavailable: string
  downloadLabel: string
  dateLabel: string
  publishedLabel: string
  viewMoreLabel: string
}

export type CommunityContent = {
  image: string
  imageAlt: string
  title: string
  subtitle: string
  gallery: CommunityGalleryItem[]
}

export type CommunityGalleryItem = {
  image: string
  alt: string
  caption?: string
}

export type ViewpointContent = {
  label: string
  title: string
  accent: string
  lead: string
  body: string
  activities: string
}

export type HomeHighlight = {
  title: string
  body: string
  href: string
}

export const defaultHomeContent: HomeContent = {
  sectionOrder: Object.keys(homeSections) as HomeSection[],
  parentLabel: 'For parents',
  parentLinks: [
    { label: 'Notices & circulars', action: 'page', href: '/notices' },
    { label: 'Entrance exam', action: 'page', href: '/entrance-exam' },
    { label: 'Call the school', action: 'call' },
    { label: 'Get directions', action: 'directions' },
  ],
  explore: { label: 'Explore GDIS', title: 'Get to know', accent: 'our school.', linkLabel: 'Explore' },
  admissions: {
    label: 'Admissions', title: 'Planning a', accent: 'school visit?',
    body: 'Contact the school office to arrange a visit or ask about classes, documents and admission dates.',
    buttonLabel: 'Contact the school', href: '/contact',
  },
  readLabel: 'Read full message',
  closeLabel: 'Close message',
  scrollLabel: 'Scroll to explore',
  seoTitle: 'Home',
  seoDescription: 'G.D. International School in Aliganj, Etah — a caring, future-ready learning community.',
  heroEyebrow: 'CBSE school in Aliganj, Etah',
  heroSlides: [
    {
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=2200&q=85',
      heading: 'Welcome to G.D. International School.',
      description: 'Providing quality education with modern facilities and experienced faculty.',
    },
    {
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2200&q=85',
      heading: 'A place to learn. A place to belong.',
      description: 'A caring learning community where every child is encouraged to grow with confidence.',
    },
    {
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2200&q=85',
      heading: 'Curiosity for today. Confidence for tomorrow.',
      description: 'Strong values, thoughtful teaching and meaningful opportunities for every learner.',
    },
  ],
  primaryCtaLabel: 'Explore admissions',
  primaryCtaHref: '/admission',
  secondaryCtaLabel: 'Contact us',
  secondaryCtaHref: '/contact',
  heroStats: [
    { label: 'Established', value: '2020' },
    { label: 'Curriculum', value: 'CBSE aligned' },
    { label: 'Location', value: 'Aliganj, Etah' },
  ],
  leadership: {
    label: 'A message from our leadership',
    summary: 'Our founder shares why the school brings science and technology together with respect for others and care for each child’s development.',
    title: 'From the',
    accent: 'Founder and Director',
    image: '/assets/Director.png',
    imageAlt: 'G.D. International School Founder and Director with students',
    paragraphs: [
      'GD International SCHOOL has, therefore been established for the specific purpose of providing the new generation with an institution which besides giving the best education in the field of modern science & technology. It cares for all round development physical, mental & spiritual and inculcates in them a deep love for high moral values and deep respect for all religions.',
      'Human nature is to be ambitious. Ambition resides in the heart of hopes. Even the nature teaches us the consequences of ambition. A flower desires to bloom and a tree bears fruits. Thus, the term ambition is itself hidden in the hopes of nature; and with the change of time and situation, the ambition of nature gets fulfilled. This is just because of its action. Therefore, we humans too, should try to transform the hopes into thoughts and thoughts into actions.',
      'As a result, the action bears the fruit of success. As noble laureate Rabindra Nath Tagore says, “Nature is the best teacher of human being”.',
      'Our educational model will be an international school with an Indian mind, an Indian heart and an Indian soul. All these inspire us to continue our best in preparing children for the 21st century. I warmly invite you to explore GDIS as we re-dedicate ourselves every day to impart the very best education to young minds.',
    ],
    signoff: 'With warm regards,',
    name: 'Mr. Sultan Singh Yadav',
    role: 'Retd. Principal',
  },
  principal: {
    label: 'A message from our principal',
    title: 'Principal’s',
    accent: 'message',
    mission: 'My mission is nation building through education and beyond.',
    quoteLead: 'And',
    quote: '“Success comes to those who work hard and stays with those, who don’t rest on the laurels of the past.”',
    image: '/assets/Principal.png',
    imageAlt: 'Principal of G.D. International School',
    leftParagraphs: [
      'We are a school with a difference..! We value individualism, creativity and innovation and strive to nurture them in our students.',
      'G.D. International School takes on the role of igniting and fueling the very fire of learning in the students to produce scholars who have the mental agility, physical vigor, strong value system and IT skills.',
      'Founded in 2020, the school is offering an environment of rich tutelage, harmonious learning and various facilities to help the learners broaden their horizons. The school’s objective is to provide pedagogy which will empower the learners with analytical and logical skills.',
      'The infrastructure of the school is being constantly upgraded to attain the highest standards of excellence.',
    ],
    rightParagraphs: [
      'Our exemplary founder Chairman persistently emphasizes on commitment, innovation and hard work.',
      'Under his able direction and leadership, we at G.D. International School are most certainly poised for an enriched future.',
      'I look forward to yet awe-inspiring forthcoming years of perpetual exaltation and success.',
      'Teamwork is always the hallmark of G.D. International School. I am very sure through collaborative effort we can achieve more to benefit our students who are the future leaders of tomorrow.',
    ],
    signoff: 'With Best Wishes and Regards',
    name: 'Mr. Akash Shukla',
    qualifications: 'BCA, MCA, M.Sc, B.Ed, LLB, Ph.D (Pursuing)',
  },
  notice: {
    label: 'School updates',
    noticesTab: 'Notices', eventsTab: 'Events',
    emptyNotices: 'No current notices or circulars.', emptyEvents: 'No upcoming events.',
    unavailable: 'Updates are temporarily unavailable.', downloadLabel: 'Download attachment',
    dateLabel: 'Date', publishedLabel: 'Published', viewMoreLabel: 'View all updates',
  },
  community: {
    image: '/assets/Director.png',
    imageAlt: 'G.D. International School community event',
    title: 'GDIS COMMUNITY',
    subtitle: 'Learning, joy and belonging',
    gallery: communityPhotos,
  },
  viewpoint: {
    label: 'About GDIS',
    title: 'Learning in and',
    accent: 'beyond the classroom.',
    lead: 'Since 2020, G.D. International School has welcomed families to our campus on Hatsari Road in Aliganj, Etah. We follow the CBSE curriculum.',
    body: 'In class, we often ask, “How did you get that answer?” When two students solve a problem in different ways, they explain their steps, listen to each other and try out a classmate’s approach.',
    activities: 'Our four houses bring students together for sports and creative projects. Whether they’re planning a rangoli design, rehearsing a dance or considering their next move in chess, children learn to make decisions and give each other time to contribute.',
  },
  highlights: [
    { title: 'About the school', body: 'Read about our history in Aliganj and the values that guide our teaching.', href: '/about-us' },
    { title: 'Facilities', body: 'See the classrooms and laboratories on campus and plan your visit.', href: '/facilities' },
    { title: 'Our teachers', body: 'Meet the people who teach and support your child.', href: '/faculty' },
    { title: 'Photo gallery', body: 'Browse photographs from campus and school activities.', href: '/gallery' },
    { title: 'Entrance exam', body: 'Find out what to revise and which details to confirm before the exam.', href: '/entrance-exam' },
    { title: 'Student life', body: 'Explore sport, art and activities beyond the classroom.', href: '/student' },
  ],
}
