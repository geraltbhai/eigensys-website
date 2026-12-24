/**
 * Copy for /claude-setup — the Claude setup offer.
 *
 * Rules for this page (from the founder):
 *  - no email address or phone number; contact is the form or a Peerlist DM
 *  - no employer or client names, no invented clients, results or testimonials
 *  - the demo is a made-up client with made-up data, and the page says so
 *  - EigenSys is independent and not affiliated with Anthropic
 */

export const offer = {
  oneLiner:
    'You explain the same job to Claude every week. We turn it into one command that does it the same way every time, with code doing the sums and checking the key figures before you see them.',
  priceFirst: '$150',
  priceAfter: '$300',
  firstClients: 'the first two clients',
  turnaround: '5 days',
  peerlist: 'https://peerlist.io/geraltbhai',
  demoZip: `${import.meta.env.BASE_URL}demo/eigensys-weekly-report-demo.zip`,
  demoZipSize: '65 KB',
  independence: 'EigenSys is independent and not affiliated with Anthropic.',
}

export const heroMeta = [
  { label: 'For', value: 'Agencies of 2–20 people on Claude' },
  { label: 'Price', value: '$150 for the first two clients' },
  { label: 'Turnaround', value: '5 days, no call needed' },
]

export const fit = {
  good: [
    'The same task comes round every week, such as client reports',
    'You can share 5 past examples, with client names removed',
    'A person still reads the result before it goes out',
  ],
  bad: [
    'A one-off job',
    'No past examples to test against',
    'You want it to send or publish on its own',
    'A budget under $100',
  ],
}

export const deliverables = [
  {
    title: 'One tested Claude skill',
    body: 'For one repeated task. It runs in the Claude app with skills turned on, or in Claude Code.',
  },
  { title: 'A short rules file', body: 'Your tone, your format, and what Claude must never do.' },
  { title: 'Safety checks', body: "Code does the sums, and your original files can't be edited." },
  {
    title: 'A test on 5 of your past examples',
    body: 'Run against a checklist we agree before starting, with the results shown.',
  },
  {
    title: 'A 5-minute walkthrough and a one-page guide',
    body: 'Recorded, so anyone on the team can pick it up later.',
  },
  { title: '7 days of fixes', body: "After handover, for anything that doesn't work as agreed." },
]

export const notIncluded = [
  'Connections to ad accounts or other apps',
  'Automatic sending or publishing',
  'Your Claude subscription',
  'A second task (quoted separately)',
]

export const steps = [
  {
    title: 'You send the task',
    body: 'What you do each week, and whether you have 5 past examples. Remove client names from the examples.',
  },
  {
    title: "We agree what 'right' looks like",
    body: 'A short checklist the 5 examples have to pass. Half the price is paid at this point.',
  },
  {
    title: 'We build and test it',
    body: 'The skill, the rules and the checks, run on your 5 examples. Done 5 days after the examples arrive.',
  },
  {
    title: 'You start using it',
    body: 'You get the skill, the test results, the walkthrough and the guide. The second half is due once the 5 examples pass, and 7 days of fixes start.',
  },
]

export const demo = {
  checks: [
    'Every money amount, percentage, multiplier and count of 100+ matches a figure the script computed',
    '"Up" and "down" match the sign of each change',
    "Last week's figure isn't passed off as this week's",
    'The table holds the right values in the right cells',
    'No banned phrases, no forecasts, no missing sections',
    'The original exports are byte-for-byte unchanged',
  ],
  passLine: 'PASS: report.md (checked figures match metrics.json; sources unchanged)',
  limits:
    "What it doesn't check: which campaign or metric a figure is attached to, counts under 100, or numbers written as words. A person still reads every report.",
  results: [
    { week: 'Nov 9–15', draft: 'PASS', sent: 'PASS', found: '' },
    { week: 'Nov 16–22', draft: 'PASS', sent: 'FAIL', found: 'Cost per conversion written as $15.43; it was $15.34' },
    { week: 'Nov 23–29', draft: 'PASS', sent: 'PASS', found: '' },
    {
      week: 'Nov 30 – Dec 6',
      draft: 'PASS',
      sent: 'FAIL',
      found: "Retargeting return written as 4.9x, last week's figure",
    },
    { week: 'Dec 7–13', draft: 'PASS', sent: 'PASS', found: '' },
  ],
}

export const faq = [
  {
    q: 'Do you need access to our ad accounts?',
    a: "No. The skill works from the exports you already download each week. Connecting accounts directly isn't part of this offer.",
  },
  {
    q: 'Will it send reports to our clients?',
    a: 'No. It drafts and checks. A person on your team reads the result and sends it.',
  },
  {
    q: 'Which Claude plan do we need?',
    a: 'Any plan that has skills with code execution turned on, or Claude Code. The subscription stays in your name and on your account.',
  },
  {
    q: 'What do you need from us to start?',
    a: 'A description of the weekly task, and 5 past examples of it with client names removed. Questions go by message, so no call is needed.',
  },
  {
    q: 'Are you connected to Anthropic?',
    a: 'No. EigenSys is an independent studio. Claude is made by Anthropic; we build on it.',
  },
]
