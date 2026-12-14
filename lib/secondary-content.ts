export type AdmissionStep = { number: string; title: string; body: string }

export type AdmissionContent = {
  seoTitle?: string
  seoDescription?: string
  banner: string
  eyebrow: string
  heroTitle: string
  heroAccent: string
  heroSummary: string
  introLabel: string
  introTitle: string
  introAccent: string
  introParagraphs: string[]
  introCtaLabel: string
  introCtaHref: string
  stepsLabel: string
  stepsTitle: string
  stepsAccent: string
  steps: AdmissionStep[]
  formEyebrow: string
  formTitle: string
  formAccent: string
  formDescription: string
  closingTitle: string
  closingAccent: string
  closingCtaLabel: string
  closingCtaHref: string
}

export type ContactContent = {
  seoTitle?: string
  seoDescription?: string
  eyebrow: string
  heroTitle: string
  heroAccent: string
  heroSummary: string
  phoneLabel: string
  emailLabel: string
  visitLabel: string
  directionsLabel: string
  ctaLabel: string
  ctaHref: string
}

export const defaultAdmissionContent: AdmissionContent = {
  seoTitle: 'Admissions',
  seoDescription: 'Check how to apply, plan a visit and confirm admission requirements for your child’s class at GDIS.',
  banner: 'For new families',
  eyebrow: 'Admissions',
  heroTitle: 'Applying to',
  heroAccent: 'G.D. International School.',
  heroSummary: 'Call the school office to check whether places are available for your child’s class and when applications close.',
  introLabel: 'Before you apply',
  introTitle: 'What to', introAccent: 'ask first.',
  introParagraphs: [
    'Tell us your child’s current class, the class you are applying for and the session you have in mind. Ask about age requirements, fees and the application deadline.',
    'If you would like to visit, arrange a time with the office. Ask which documents to bring and whether your child needs an entrance assessment.',
  ],
  introCtaLabel: 'Contact admissions →', introCtaHref: '/contact',
  stepsLabel: 'How to apply',
  stepsTitle: 'From enquiry to', stepsAccent: 'application.',
  steps: [
    { number: '01 / CHECK', title: 'Confirm availability', body: 'Check eligibility and available places for your chosen class before gathering paperwork.' },
    { number: '02 / PREPARE', title: 'Collect your documents', body: 'Request the document list and any assessment instructions for your child’s class.' },
    { number: '03 / APPLY', title: 'Submit the application', body: 'Follow the office’s submission instructions and ask how and when you will hear back.' },
  ],
  formEyebrow: 'Ask the admissions team',
  formTitle: 'Admission',
  formAccent: 'Enquiry Form',
  formDescription: 'Share your details and our admission team will help you with the next step.',
  closingTitle: 'Want to know more about',
  closingAccent: 'student life?',
  closingCtaLabel: 'Explore student life →',
  closingCtaHref: '/student',
}

export const defaultContactContent: ContactContent = {
  seoTitle: 'Contact Us',
  seoDescription: 'Contact G.D. International School in Aliganj, Etah.',
  eyebrow: 'Contact GDIS',
  heroTitle: 'Reach the',
  heroAccent: 'school office.',
  heroSummary: 'Call or email to arrange a campus visit, discuss admissions or request a teacher meeting. Mention the class and the reason for your enquiry.',
  phoneLabel: 'Call',
  emailLabel: 'Email',
  visitLabel: 'Visit',
  directionsLabel: 'Get directions ↗',
  ctaLabel: 'Read the admissions guide →',
  ctaHref: '/admission',
}
