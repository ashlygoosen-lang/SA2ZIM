'use server'

import config from '@payload-config'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'

function text(formData: FormData, field: string) {
  const value = formData.get(field)
  return typeof value === 'string' ? value.trim() : ''
}

export async function loginAction(formData: FormData) {
  const email = text(formData, 'email').toLowerCase()
  const password = text(formData, 'password')
  if (!email || !password) redirect('/account/login?error=missing')

  try {
    await appAuth.login(email, password)
  } catch {
    redirect('/account/login?error=invalid')
  }
  redirect('/account')
}

export async function registerAction(formData: FormData) {
  const fullName = text(formData, 'fullName')
  const phone = text(formData, 'phone')
  const email = text(formData, 'email').toLowerCase()
  const password = text(formData, 'password')
  if (!fullName || !phone || !email || password.length < 8) redirect('/account/register?error=invalid')

  const payload = await getPayload({ config })
  try {
    await payload.create({
      collection: 'users',
      overrideAccess: false,
      data: { fullName, phone, email, password },
    })
  } catch {
    redirect('/account/register?error=exists')
  }
  redirect('/account/login?registered=1')
}

export async function logoutAction() {
  await appAuth.logout()
  redirect('/')
}
