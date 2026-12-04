import 'server-only'

import config from '@payload-config'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

/** Returns the signed-in Payload admin, or redirects to the admin login. */
export async function requireStaff() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user || user.collection !== 'admins') redirect('/admin/login?redirect=/staff')
  return { payload, user }
}
