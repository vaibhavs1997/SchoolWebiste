import { neon } from '@neondatabase/serverless'
import { parseEnquiry } from '@/lib/admission-enquiry'

type Enquiry = NonNullable<ReturnType<typeof parseEnquiry>>

async function insertEnquiry(url: string, data: Enquiry) {
  const sql = neon(url, { fetchOptions: { signal: AbortSignal.timeout(12000) } })
  await sql`INSERT INTO public.admission_enquiries
    (parent_name, email, phone, enquiry_type, school_stage, message, consent)
    VALUES (${data.name}, ${data.email}, ${data.phone}, ${data.enquiry}, ${data.stage}, ${data.message}, ${data.consent})`
}

export async function handleEnquiry(request: Request, write = insertEnquiry) {
  const reply = (status: number) => Response.json({ saved: status === 201 }, {
    status, headers: { 'Cache-Control': 'no-store' },
  })
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return reply(403)
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return reply(415)
  const reader = request.body?.getReader()
  if (!reader) return reply(400)
  const decoder = new TextDecoder()
  let body = ''
  let size = 0
  let enquiry
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 16384) {
        await reader.cancel()
        return reply(413)
      }
      body += decoder.decode(value, { stream: true })
    }
    enquiry = parseEnquiry(JSON.parse(body + decoder.decode()))
  } catch {
    return reply(400)
  }
  if (!enquiry) return reply(400)
  const url = process.env.DATABASE_URL
  if (!url) return reply(503)
  try {
    await write(url, enquiry)
    return reply(201)
  } catch {
    // Never return storage errors or log personal details.
    return reply(503)
  }
}
