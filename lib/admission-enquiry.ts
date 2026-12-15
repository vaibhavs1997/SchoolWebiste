export const enquiryTypes = ['New admission', 'Campus visit', 'General enquiry']
export const schoolStages = ['Pre-primary', 'Primary', 'Middle school', 'Secondary school', 'Senior secondary']

export function parseEnquiry(input: unknown) {
  if (!input || typeof input !== 'object') return
  const data = input as Record<string, unknown>
  const field = (key: string) => typeof data[key] === 'string' ? data[key].trim() : ''
  const name = field('name')
  const email = field('email')
  const phone = field('phone').replace(/[ ()-]/g, '')
  const enquiry = field('enquiry')
  const stage = field('class')
  const message = field('message')

  if (data.website || data.consent !== 'yes' || !name || name.length > 100 || /[\r\n]/.test(name) ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^\+?[0-9]{10,15}$/.test(phone) || !enquiryTypes.includes(enquiry) ||
      !schoolStages.includes(stage) || message.length > 1500 ||
      (data.message !== undefined && typeof data.message !== 'string')) return

  return { name, email, phone, enquiry, stage, message, consent: true }
}
