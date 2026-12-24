import { useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { ArrowRight, Check, Download, LoaderCircle, Minus, X } from 'lucide-react'
import Logo from '../components/ui/Logo'
import ThemeToggle from '../components/ui/ThemeToggle'
import ArrowButton from '../components/ui/ArrowButton'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { useTheme } from '../hooks/useTheme'
import { useScrolled } from '../hooks/useScrolled'
import { site, web3formsAccessKey } from '../content/site'
import { deliverables, demo, faq, fit, heroMeta, notIncluded, offer, steps } from '../content/claudeSetup'
import sampleReport from '../content/sample-report.md?raw'

const ease = [0.22, 1, 0.36, 1]

/* ------------------------------------------------------------------ */
/* A small renderer for the sample report: headings, bold, bullets and */
/* one table. Enough for this file, not a general Markdown parser.     */
/* ------------------------------------------------------------------ */
function inline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? (
      <strong key={i} className="font-medium text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  )
}

function ReportView({ markdown }) {
  const lines = markdown.trim().split('\n')
  const out = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('# ')) {
      out.push(
        <h3 key={i} className="text-[1.0625rem] font-medium tracking-[-0.01em] text-ink">
          {line.slice(2)}
        </h3>,
      )
    } else if (line.startsWith('## ')) {
      out.push(
        <p key={i} className="eyebrow mt-6 !text-accent-text">
          {line.slice(3)}
        </p>,
      )
    } else if (line.startsWith('|')) {
      const rows = []
      while (i < lines.length && lines[i].startsWith('|')) {
        if (!/^\|[-| ]+\|$/.test(lines[i]))
          rows.push(
            lines[i]
              .split('|')
              .slice(1, -1)
              .map((c) => c.trim()),
          )
        i += 1
      }
      const [head, ...body] = rows
      out.push(
        <div key={`t${i}`} className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[0.8125rem]">
            <thead>
              <tr className="border-b border-line-strong">
                {head.map((cell, c) => (
                  <th
                    key={c}
                    className={`py-2 pr-2 font-mono text-[0.625rem] font-normal tracking-[0.04em] text-ash uppercase sm:pr-3 sm:text-[0.6875rem] ${c ? 'text-right' : ''}`}
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r} className="border-b border-line">
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`py-2 pr-2 tabular-nums sm:pr-3 ${c ? 'text-right font-mono text-[0.72rem] text-charcoal sm:text-[0.78rem]' : 'text-charcoal'}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    } else if (line.startsWith('- ')) {
      const items = []
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2))
        i += 1
      }
      out.push(
        <ul key={`u${i}`} className="mt-3 space-y-2">
          {items.map((item, n) => (
            <li key={n} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-graphite">
              <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 rounded-full bg-accent" />
              <span>{inline(item)}</span>
            </li>
          ))}
        </ul>,
      )
      continue
    } else if (line.trim()) {
      out.push(
        <p key={i} className="mt-2 text-[0.9375rem] leading-relaxed text-charcoal">
          {inline(line)}
        </p>,
      )
    }
    i += 1
  }
  return <div>{out}</div>
}

/* ------------------------------------------------------------------ */

function Header() {
  const scrolled = useScrolled(16)
  const links = [
    { label: 'What you get', href: '#included' },
    { label: 'Demo', href: '#demo' },
    { label: 'Price', href: '#price' },
    { label: 'FAQ', href: '#faq' },
  ]
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ease-studio ${
        scrolled
          ? 'border-line bg-paper/80 backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent bg-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <nav aria-label="Primary" className="frame flex h-16 items-center justify-between">
        <a href="/" aria-label={`${site.name} home`} className="rounded-md">
          <Logo />
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex h-9 items-center px-3 text-[0.8125rem] text-graphite transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <ArrowButton href="#start" size="sm">
            Send your task
          </ArrowButton>
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-line">
      <div className="frame guides pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-line py-1.5 pr-3.5 pl-2 !text-graphite"
        >
          <span className="inline-block size-1.5 rounded-[1px] bg-accent" aria-hidden="true" />
          EigenSys / Claude setup
        </motion.p>

        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="display mt-8 max-w-[15ch] text-[clamp(2.6rem,7vw,5.75rem)] sm:mt-10"
        >
          One weekly task, turned into <span className="text-accent">one Claude command.</span>
        </motion.h1>

        <div className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease }}
            className="lg:col-span-6"
          >
            <p className="max-w-[46ch] text-lg leading-relaxed text-graphite sm:text-xl sm:leading-relaxed">
              {offer.oneLiner}
            </p>
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <ArrowButton href="#start" size="lg">
                Send your weekly task
              </ArrowButton>
              <ArrowButton href="#demo" variant="secondary" size="lg" arrow={false}>
                See the demo
              </ArrowButton>
            </div>
            <p className="mt-6 font-mono text-xs text-ash">{offer.independence}</p>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="self-end border-t border-line lg:col-span-5 lg:col-start-8"
          >
            {heroMeta.map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                <dt className="eyebrow">{row.label}</dt>
                <dd className="text-right text-sm text-ink">{row.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}

function Fit() {
  return (
    <section id="fit" aria-labelledby="fit-title" className="border-b border-line">
      <div className="frame guides py-20 sm:py-28">
        <SectionHeader
          id="fit-title"
          index="01"
          label="Who it's for"
          title="For small agencies that already pay for Claude."
          description="The owner or operations lead of a marketing agency with 2 to 20 people. Someone re-explains the format, tone and rules to Claude every week, and someone else still rechecks every number by hand."
        />
        <div className="mt-12 grid gap-3 sm:mt-16 sm:gap-4 md:grid-cols-2">
          <Reveal className="rounded-2xl border border-accent-line bg-accent-soft p-6 sm:p-8">
            <p className="eyebrow !text-accent-text">A good fit</p>
            <ul className="mt-5 space-y-3">
              {fit.good.map((item) => (
                <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-charcoal">
                  <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.07} className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <p className="eyebrow">Not a fit</p>
            <ul className="mt-5 space-y-3">
              {fit.bad.map((item) => (
                <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-graphite">
                  <X className="mt-1 size-4 shrink-0 text-ash" strokeWidth={2} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Included() {
  return (
    <section id="included" aria-labelledby="included-title" className="border-b border-line">
      <div className="frame guides py-20 sm:py-28">
        <SectionHeader id="included-title" index="02" label="What you get" title="Everything one weekly task needs." />
        <div className="mt-12 grid border-t border-l border-line sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04} className="border-r border-b border-line p-6 sm:p-8">
              <p className="font-mono text-[0.6875rem] text-accent tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 text-lg font-medium tracking-[-0.015em] text-ink">{item.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-graphite">{item.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
          <p className="eyebrow shrink-0">Not included</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {notIncluded.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-graphite">
                <Minus className="size-3.5 text-ash" strokeWidth={2} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section id="how" aria-labelledby="how-title" className="border-b border-line">
      <div className="frame guides py-20 sm:py-28">
        <SectionHeader
          id="how-title"
          index="03"
          label="How it works"
          title="Four steps, by message."
          description="Questions go by message, so no call is needed."
        />
        <ol className="mt-12 grid gap-3 sm:mt-16 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 0.06}
              className="rounded-2xl border border-line bg-paper p-6"
            >
              <p className="font-mono text-[0.6875rem] text-ash tabular-nums">Step {index + 1}</p>
              <h3 className="mt-3 text-[1.0625rem] font-medium tracking-[-0.015em] text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-graphite">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="border-b border-line bg-mist">
      <div className="frame guides py-20 sm:py-28">
        <SectionHeader
          id="demo-title"
          index="04"
          label="Demo"
          title="See it on a made-up client."
          description="Acme Coffee Co. isn't a real client, and none of these numbers are real. We generated seven weeks of ad exports for it and built the skill an agency would get: Claude writes the weekly update, and a script checks its money amounts, percentages and ratios against the computed figures before anyone sees it."
        >
          <Reveal delay={0.1}>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent-line bg-paper px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.06em] text-accent-text uppercase">
              Made-up client · made-up data
            </p>
          </Reveal>
        </SectionHeader>

        <div className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-12">
          <Reveal className="min-w-0 rounded-2xl border border-line bg-paper p-5 sm:p-8 lg:col-span-7">
            <p className="eyebrow mb-5 flex items-center justify-between gap-4">
              <span>Sample output · report.md</span>
              <span className="hidden sm:inline">Written by Claude, checked by code</span>
            </p>
            <ReportView markdown={sampleReport} />
          </Reveal>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <Reveal delay={0.06} className="min-w-0 rounded-2xl border border-line bg-paper p-5 sm:p-8">
              <p className="eyebrow">What the check enforces</p>
              <ul className="mt-4 space-y-2.5">
                {demo.checks.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-charcoal">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.8125rem] leading-relaxed text-graphite">{demo.limits}</p>
              <pre className="mt-6 overflow-x-auto rounded-lg border border-line bg-void px-4 py-3 font-mono text-[0.72rem] leading-relaxed whitespace-pre-wrap text-chalk">
                <span className="text-accent">$</span> python3 check_report.py out/2026-W51/report.md …{'\n'}
                <span className="text-accent">{demo.passLine}</span>
              </pre>
            </Reveal>

            <Reveal delay={0.12} className="min-w-0 rounded-2xl border border-line bg-paper p-5 sm:p-8">
              <p className="eyebrow">The 5-example test</p>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-graphite">
                The skill's draft for five past weeks, next to the report the made-up agency sent by hand. We planted
                two typical slips in those sent reports to show what the check catches.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-[0.8125rem]">
                  <thead>
                    <tr className="border-b border-line-strong font-mono text-[0.6875rem] tracking-[0.06em] text-ash uppercase">
                      <th className="py-2 pr-3 font-normal">Week</th>
                      <th className="py-2 pr-3 font-normal">Skill</th>
                      <th className="py-2 font-normal">Sent by hand</th>
                    </tr>
                  </thead>
                  <tbody>
                    {demo.results.map((row) => (
                      <tr key={row.week} className="border-b border-line align-top">
                        <td className="py-2 pr-3 whitespace-nowrap text-charcoal">{row.week}</td>
                        <td className="py-2 pr-3 font-mono text-[0.75rem] text-accent-text">{row.draft}</td>
                        <td className="py-2 text-charcoal">
                          <span className={`font-mono text-[0.75rem] ${row.sent === 'FAIL' ? 'text-ink' : 'text-ash'}`}>
                            {row.sent}
                          </span>
                          {row.found && (
                            <span className="mt-0.5 block text-[0.78rem] leading-snug text-graphite">{row.found}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <a
                href={offer.demoZip}
                download
                className="group mt-6 inline-flex items-center gap-2 font-mono text-sm text-ink underline decoration-accent-line underline-offset-4 transition-colors hover:text-accent-text"
              >
                <Download className="size-4" strokeWidth={1.75} aria-hidden="true" />
                Download the demo (zip, {offer.demoZipSize})
              </a>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-ash">
                The skill, the scripts, the made-up data, 23 tests of the checker and the 9 cases it misses or wrongly
                rejects.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function Price() {
  return (
    <section id="price" aria-labelledby="price-title" className="border-b border-line">
      <div className="frame guides py-20 sm:py-28">
        <SectionHeader id="price-title" index="05" label="Price" title="One task, one fixed price." />
        <Reveal className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-16 md:grid-cols-3">
          <div className="bg-paper p-6 sm:p-8">
            <p className="eyebrow">First two clients</p>
            <p className="display mt-4 text-[3.5rem] text-ink">{offer.priceFirst}</p>
            <p className="mt-2 text-sm text-graphite">Then {offer.priceAfter} from client three.</p>
          </div>
          <div className="bg-paper p-6 sm:p-8">
            <p className="eyebrow">How it's paid</p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-charcoal">
              Half at the start. Half once the 5 examples pass the checklist we agreed up front.
            </p>
          </div>
          <div className="bg-paper p-6 sm:p-8">
            <p className="eyebrow">Turnaround</p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-charcoal">
              {offer.turnaround} after your past examples arrive, then 7 days of fixes.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-b border-line">
      <div className="frame guides py-20 sm:py-28">
        <SectionHeader id="faq-title" index="06" label="FAQ" title="Questions agencies ask first." />
        <div className="mt-12 border-t border-line sm:mt-16 lg:ml-[25%]">
          {faq.map((item, index) => {
            const isOpen = open === index
            return (
              <div key={item.q} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-[1.0625rem] font-medium tracking-[-0.01em] text-ink">{item.q}</span>
                  <span
                    className={`font-mono text-lg text-accent transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {isOpen && <p className="max-w-[62ch] pb-6 text-[0.9375rem] leading-relaxed text-graphite">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const inputClass =
  'w-full rounded-lg border border-line bg-paper px-4 py-3 text-[0.9375rem] text-ink placeholder:text-ash transition-colors focus:border-accent focus:outline-none'

function StartForm() {
  const [status, setStatus] = useState('idle')

  const onSubmit = async (event) => {
    event.preventDefault()
    setStatus('submitting')
    const form = event.currentTarget
    const data = new FormData(form)
    data.append('access_key', web3formsAccessKey)
    data.append('subject', `Claude setup request from ${data.get('name')}`)
    data.append('from_name', site.name)
    data.append('offer', 'Claude setup for one weekly task')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      const result = await response.json()
      setStatus(result.success ? 'success' : 'error')
      if (result.success) form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-line bg-mist p-6" role="status" aria-live="polite">
        <p className="flex items-center gap-2.5 text-lg font-medium text-ink">
          <Check className="size-5 text-accent" strokeWidth={1.75} aria-hidden="true" />
          Message sent
        </p>
        <p className="mt-2 text-sm leading-relaxed text-graphite">{site.responseTime}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cs-name" className="sr-only">
            Your name
          </label>
          <input id="cs-name" name="name" type="text" required placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="cs-email" className="sr-only">
            Email address
          </label>
          <input id="cs-email" name="email" type="email" required placeholder="Email address" className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="cs-message" className="sr-only">
          The weekly task
        </label>
        <textarea
          id="cs-message"
          name="message"
          required
          rows={5}
          placeholder="The weekly task, and whether you have 5 past examples. Please remove client names from the examples."
          className={`${inputClass} resize-none`}
        />
      </div>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group inline-flex h-13 shrink-0 items-center justify-center gap-2.5 rounded-full bg-accent-btn px-6 text-base font-medium whitespace-nowrap text-accent-btn-text transition-colors duration-200 hover:brightness-95 disabled:opacity-60"
        >
          <span>{status === 'submitting' ? 'Sending…' : 'Send your weekly task'}</span>
          {status === 'submitting' ? (
            <LoaderCircle aria-hidden="true" className="size-[1.05em] animate-spin" strokeWidth={1.75} />
          ) : (
            <ArrowRight
              aria-hidden="true"
              className="size-[1.05em] transition-transform duration-300 ease-studio group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          )}
        </button>
        {status === 'error' && (
          <p role="alert" className="text-sm text-graphite">
            Something went wrong. Please try again, or message us on Peerlist.
          </p>
        )}
      </div>
    </form>
  )
}

function Start() {
  return (
    <section id="start" aria-labelledby="start-title">
      <div className="frame guides py-24 sm:py-32">
        <Reveal as="h2" id="start-title" className="display max-w-[14ch] text-[clamp(2.6rem,6.4vw,5.25rem)]">
          Send us the task you repeat every week.
        </Reveal>
        <div className="mt-12 grid gap-12 border-t border-line pt-10 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={0.06} className="lg:col-span-7">
            <StartForm />
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">Two things to include</p>
            <ol className="mt-4 border-t border-line">
              {['What the task is and how often you do it', 'Whether you have 5 past examples (names removed)'].map(
                (item, index) => (
                  <li key={item} className="flex items-baseline gap-4 border-b border-line py-3.5">
                    <span className="font-mono text-[0.6875rem] text-accent tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[0.9375rem] text-charcoal">{item}</span>
                  </li>
                ),
              )}
            </ol>
            <p className="mt-6 text-sm leading-relaxed text-graphite">
              Prefer a DM?{' '}
              <a
                href={offer.peerlist}
                target="_blank"
                rel="noreferrer"
                className="text-ink underline decoration-accent-line underline-offset-4 hover:text-accent-text"
              >
                Message us on Peerlist
              </a>
              .
            </p>
            <p className="mt-3 font-mono text-xs text-ash">{site.responseTime}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="frame guides flex flex-col gap-4 py-8 font-mono text-[0.6875rem] text-ash sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.year} {site.name}. {offer.independence}
        </p>
        <a href="/" className="text-graphite transition-colors hover:text-ink">
          {site.domain}
        </a>
      </div>
    </footer>
  )
}

export default function ClaudeSetup() {
  const { theme } = useTheme()
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell" data-theme={theme}>
        <Header />
        <main id="main">
          <Hero />
          <Fit />
          <Included />
          <Steps />
          <Demo />
          <Price />
          <Faq />
          <Start />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
