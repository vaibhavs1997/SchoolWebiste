export type NavigationItem = {
  label: string
  href: string
}

export type SocialLink = {
  label: string
  href: string
  platform: 'instagram' | 'facebook' | 'youtube' | 'whatsapp'
}

export type AdmissionPopup = {
  enabled: boolean
  poster?: { url: string; alt?: string }
  title: string
  message: string
  linkLabel: string
  linkHref: string
}

export type SiteSettings = {
  admissionPopup: AdmissionPopup
  schoolName: string
  tagline: string
  logoUrl?: string
  phone: string
  email: string
  announcement: string
  announcementLinkLabel: string
  announcementLinkHref: string
  navigation: NavigationItem[]
  addressLineOne: string
  addressLineTwo: string
  directionsUrl: string
  mapEmbedUrl: string
  socialLinks: SocialLink[]
}

export type FooterSettings = {
  schoolName: string
  tagline: string
  logoUrl?: string
  motto: string
  exploreTitle: string
  exploreLinks: NavigationItem[]
  resourcesTitle: string
  resourceLinks: NavigationItem[]
  socialTitle: string
  socialLinks: SocialLink[]
  visitTitle: string
  addressLineOne: string
  addressLineTwo: string
  directionsLabel: string
  directionsUrl: string
  mapEmbedUrl: string
  copyrightTemplate: string
  closingMessage: string
}

export const documentLink = { href: '/documents', label: 'Document' }

export const defaultSiteSettings: SiteSettings = {
  admissionPopup: {
    enabled: false,
    title: 'Admissions are open',
    message: 'Explore admission details and contact the school to learn more about applying.',
    linkLabel: 'Explore admissions',
    linkHref: '/admission',
  },
  schoolName: 'G.D. International School',
  tagline: 'Inspiring Lifelong Learning',
  phone: '+91 78301 22354',
  email: 'info@gdinternationalschoolaliganj.in',
  announcement: 'Admissions open for the 2026-27 academic session',
  announcementLinkLabel: 'Explore admission process ↗',
  announcementLinkHref: '/admission',
  navigation: [
    { href: '/', label: 'Home' },
    { href: '/about-us', label: 'About us' },
    { href: '/admission', label: 'Admission' },
    { href: '/faculty', label: 'Faculty' },
    documentLink,
    { href: '/entrance-exam', label: 'Entrance exam' },
  ],
  addressLineOne: 'Hatsari Road, Aliganj (Etah)',
  addressLineTwo: 'Uttar Pradesh · 207247',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Hatsari+Road%2C+Aliganj%2C+Etah',
  mapEmbedUrl: 'https://www.google.com/maps?q=Hatsari%20Road%2C%20Aliganj%2C%20Etah%2C%20Uttar%20Pradesh%20207247&output=embed',
  socialLinks: [
    { label: 'WhatsApp', href: 'https://wa.me/917830122354', platform: 'whatsapp' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100077016930397', platform: 'facebook' },
    { label: 'Instagram', href: 'https://www.instagram.com/gdisaliganj2020/', platform: 'instagram' },
    { label: 'YouTube', href: 'https://www.youtube.com/@g.d.internationalschool7226', platform: 'youtube' },
  ],
}

export const defaultFooterSettings: FooterSettings = {
  schoolName: defaultSiteSettings.schoolName,
  tagline: defaultSiteSettings.tagline,
  motto: 'An international school with an Indian mind, heart and soul.',
  exploreTitle: 'Explore',
  exploreLinks: [
    { href: '/about-us', label: 'About us' },
    { href: '/faculty', label: 'Faculty' },
    { href: '/student', label: 'Student life' },
    { href: '/facilities', label: 'Facilities' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/entrance-exam', label: 'Entrance exam' },
  ],
  resourcesTitle: 'Resources',
  resourceLinks: [
    { href: '/admission', label: 'Admissions' },
    { href: '/notices', label: 'Notices & circulars' },
    documentLink,
    { href: '/contact', label: 'Contact us' },
  ],
  socialTitle: 'Follow along',
  socialLinks: defaultSiteSettings.socialLinks,
  visitTitle: 'Visit us',
  addressLineOne: defaultSiteSettings.addressLineOne,
  addressLineTwo: defaultSiteSettings.addressLineTwo,
  directionsLabel: 'Get directions',
  directionsUrl: defaultSiteSettings.directionsUrl,
  mapEmbedUrl: defaultSiteSettings.mapEmbedUrl,
  copyrightTemplate: '{year} {schoolName}. All rights reserved.',
  closingMessage: 'Made for curious minds',
}
