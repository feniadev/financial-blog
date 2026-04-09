import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { writeClient } from '@/lib/sanity/client'
import { welcomeEmailHtml } from '@/lib/email/WelcomeEmail'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  const { email } = await request.json()

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
  }

  // Check for duplicate
  const existing = await writeClient.fetch(
    `*[_type == "subscriber" && email == $email][0]`,
    { email }
  )

  if (existing) {
    return NextResponse.json({ error: 'You are already subscribed.' }, { status: 409 })
  }

  // Save to Sanity
  await writeClient.create({
    _type: 'subscriber',
    email,
    subscribedAt: new Date().toISOString(),
    status: 'active',
  })

  // Send welcome email
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: email,
    subject: 'Welcome to FinancialBlog',
    html: welcomeEmailHtml(email),
  })

  return NextResponse.json({ success: true })
}
