import { handleEnquiry } from '@/lib/save-enquiry'

export async function POST(request: Request) {
  return handleEnquiry(request)
}
