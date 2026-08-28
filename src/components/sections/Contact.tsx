import { type ChangeEvent, type FormEvent, useState } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { portfolio } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FadeIn, Section } from '@/components/ui/FadeIn'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const empty: FormState = { name: '', email: '', subject: '', message: '' }

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (values.subject.trim().length < 3) errors.subject = 'Add a short subject.'
  if (values.message.trim().length < 20) {
    errors.message = 'Message should be at least 20 characters.'
  }
  return errors
}

export function Contact() {
  const [values, setValues] = useState<FormState>(empty)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [statusText, setStatusText] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })
        if (!response.ok) throw new Error('Request failed')
        setStatusText('Message sent. I’ll get back to you soon.')
      } else {
        await new Promise((resolve) => setTimeout(resolve, 600))
        setStatusText(
          'Form validated. Connect VITE_CONTACT_ENDPOINT in .env to deliver messages. Until then, email works best.',
        )
      }
      setStatus('sent')
      setValues(empty)
    } catch {
      setStatus('error')
      setStatusText('Could not send right now. Please email me directly.')
    }
  }

  function field(name: keyof FormState) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = event.currentTarget.value
        setValues((current) => ({ ...current, [name]: value }))
      },
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    }
  }

  const fieldClass =
    'mt-1.5 w-full rounded-xl border border-line bg-bg/70 px-3 py-2.5 text-sm text-ink placeholder:text-faint'

  return (
    <Section id="contact" labelledBy="contact-heading">
      <SectionHeading
        id="contact-heading"
        eyebrow="Contact"
        title={portfolio.contact.heading}
        description={portfolio.contact.text}
      />
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <FadeIn>
          <ul className="space-y-4">
            <li className="rounded-2xl border border-line bg-elevated/50 p-4">
              <p className="flex items-center gap-2 text-xs tracking-wide text-faint uppercase">
                <Mail size={14} /> Email
              </p>
              <a className="mt-1 block text-sm hover:text-accent" href={portfolio.social.email}>
                {portfolio.email}
              </a>
            </li>
            <li className="rounded-2xl border border-line bg-elevated/50 p-4">
              <p className="flex items-center gap-2 text-xs tracking-wide text-faint uppercase">
                <GithubIcon size={14} /> GitHub
              </p>
              <a
                className="mt-1 block break-all text-sm hover:text-accent"
                href={portfolio.social.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {portfolio.social.github.replace('https://', '')}
              </a>
            </li>
            <li className="rounded-2xl border border-line bg-elevated/50 p-4">
              <p className="flex items-center gap-2 text-xs tracking-wide text-faint uppercase">
                <LinkedinIcon size={14} /> LinkedIn
              </p>
              <a
                className="mt-1 block break-all text-sm hover:text-accent"
                href={portfolio.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {portfolio.social.linkedin.replace('https://www.', '')}
              </a>
            </li>
            <li className="rounded-2xl border border-line bg-elevated/50 p-4">
              <p className="flex items-center gap-2 text-xs tracking-wide text-faint uppercase">
                <MapPin size={14} /> Location
              </p>
              <p className="mt-1 text-sm">{portfolio.location}</p>
            </li>
          </ul>
        </FadeIn>
        <FadeIn delay={0.06}>
          <form
            className="rounded-3xl border border-line bg-elevated/40 p-5 sm:p-7"
            onSubmit={onSubmit}
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                Name
                <input
                  {...field('name')}
                  autoComplete="name"
                  placeholder="Your name"
                  className={cn(fieldClass, errors.name && 'border-red-400/70')}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-1 text-xs text-red-300">
                    {errors.name}
                  </p>
                ) : null}
              </label>
              <label className="block text-sm">
                Email
                <input
                  {...field('email')}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={cn(fieldClass, errors.email && 'border-red-400/70')}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-1 text-xs text-red-300">
                    {errors.email}
                  </p>
                ) : null}
              </label>
            </div>
            <label className="mt-4 block text-sm">
              Subject
              <input
                {...field('subject')}
                placeholder="Internship / project discussion"
                className={cn(fieldClass, errors.subject && 'border-red-400/70')}
              />
              {errors.subject ? (
                <p id="subject-error" className="mt-1 text-xs text-red-300">
                  {errors.subject}
                </p>
              ) : null}
            </label>
            <label className="mt-4 block text-sm">
              Message
              <textarea
                {...field('message')}
                rows={6}
                placeholder="What role or project should I look at?"
                className={cn(fieldClass, 'resize-y', errors.message && 'border-red-400/70')}
              />
              {errors.message ? (
                <p id="message-error" className="mt-1 text-xs text-red-300">
                  {errors.message}
                </p>
              ) : null}
            </label>
            <div className="mt-6">
              <Button type="submit" disabled={status === 'sending'}>
                <Send size={16} />
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </Button>
            </div>
            {statusText ? (
              <p
                className={cn(
                  'mt-4 text-sm',
                  status === 'error' ? 'text-red-300' : 'text-emerald-300',
                )}
                role="status"
              >
                {statusText}
              </p>
            ) : null}
          </form>
        </FadeIn>
      </div>
    </Section>
  )
}
