export const pageSlugs = ['about-us', 'faculty', 'student', 'entrance-exam', 'facilities']
export const publicPaths = ['/', '/documents', '/gallery', '/admission', '/contact', '/notices', '/events', ...pageSlugs.map(slug => '/' + slug)]
const destinations = new Set([...publicPaths, '/admission#admission-form'])

export function validLink(value: unknown): value is string {
  if (typeof value !== 'string' || /[\s\\]/.test(value)) return false
  if (destinations.has(value.replace(/(.)\/$/, '$1'))) return true
  return /^https:\/\//.test(value) && URL.canParse(value)
}

export function checkLink(value?: string) {
  return !value || validLink(value) || 'Choose an existing page such as /notices or enter a complete https:// address.'
}

export function validProfile(value: string) {
  return validLink(value) && value.startsWith('https://') && new URL(value).pathname !== '/'
}
