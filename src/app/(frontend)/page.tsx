'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { dateKey, demoWorkspace, getRules, phases, questions, statuses, type Status, type Workspace } from '@/lib/approvals'
import { EmptyArt, HeroArt, Icon, type IconName } from './Artwork'

const primary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-forest disabled:cursor-not-allowed disabled:opacity-60'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-line bg-white/55 px-5 py-2.5 text-sm font-bold text-ink transition hover:border-brand hover:bg-mint disabled:opacity-60'
const panel = 'rounded-2xl border border-line bg-white shadow-[0_3px_16px_#163a2910]'
const field = 'min-h-12 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink'
const emptyEntry = { status: 'Not started' as Status, due: '', checked: [] as number[] }
const statusStyle = {
  'Not started': { icon: 'circle', color: '#abb9b1', className: 'bg-[#eef1ee] text-[#42534b]' },
  'In progress': { icon: 'clock', color: '#f2ac48', className: 'bg-[#fff0d8] text-[#67410b]' },
  Submitted: { icon: 'send', color: '#5d8da6', className: 'bg-[#e5f0fa] text-[#244d65]' },
  Approved: { icon: 'check', color: '#0f6b4f', className: 'bg-mint text-[#0d5c43]' },
} satisfies Record<Status, { icon: IconName; color: string; className: string }>

type View = 'home' | 'login' | 'signup' | 'questions' | 'overview' | 'checklist' | 'calendar'
type Account = { name: string; workspace: Workspace | null }
type Rule = ReturnType<typeof getRules>[number]

function Logo({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick} className="inline-flex min-h-11 shrink-0 items-center gap-2.5 text-left" aria-label="ApprovalMitra home">
    <span className="grid size-9 place-items-center rounded-[11px] bg-brand text-white"><Icon name="shield" size={22} /></span>
    <span className="font-heading text-[20px] font-extrabold tracking-[-.045em]">Approval<span className="text-brand">Mitra</span></span>
  </button>
}
function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-bold uppercase tracking-[.15em] text-brand">{children}</p>
}
const steps: { icon: IconName; title: string; text: string; tone: string }[] = [
  { icon: 'list', title: 'Tell us about your business', text: 'Answer eight quick questions about your unit, location and operations.', tone: 'bg-mint text-brand' },
  { icon: 'file', title: 'Get your approval checklist', text: 'See what applies to you, what documents to prepare and where to apply.', tone: 'bg-[#fff0d8] text-[#754810]' },
  { icon: 'calendar', title: 'Stay ahead of deadlines', text: 'Track each approval and see what’s due next, all in one place.', tone: 'bg-mint text-brand' },
]

function StatusBadge({ status }: { status: Status }) {
  const style = statusStyle[status]
  return <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${style.className}`}><Icon name={style.icon} size={14} />{status}</span>
}

function Landing({ go, start, demo, signedIn, canResume }: { go: (view: View) => void; start: () => void; demo: () => void; signedIn: boolean; canResume: boolean }) {
  return <>
    <header className="border-b border-line/70">
      <div className="mx-auto flex min-h-[76px] max-w-[1328px] items-center justify-between gap-3 px-5 md:px-12">
        <Logo onClick={() => go('home')} />
        <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-semibold text-muted md:flex">
          <a className="inline-flex min-h-11 items-center hover:text-brand" href="#how-it-works">How it works</a>
          <a className="inline-flex min-h-11 items-center hover:text-brand" href="#anils-story">Anil’s story</a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <button onClick={() => go(signedIn ? (canResume ? 'overview' : 'questions') : 'login')} className="min-h-11 px-1 text-sm font-bold whitespace-nowrap text-ink hover:text-brand sm:px-2">{signedIn ? 'My workspace' : 'Log in'}</button>
          <button onClick={start} className={`${primary} hidden sm:inline-flex`}>Get started <Icon name="arrow" size={17} /></button>
        </div>
      </div>
    </header>
    <main>
      <section className="mx-auto grid max-w-[1328px] items-center gap-10 px-5 pt-12 pb-12 md:px-12 min-[900px]:grid-cols-[.98fr_1.02fr] min-[900px]:gap-8 lg:gap-10 lg:pt-[64px] lg:pb-[64px]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d5e4d8] bg-[#eaf2e9] px-3 py-1.5 text-xs font-bold tracking-[.09em] text-[#235d46] uppercase"><Icon name="pin" size={15} /> Built for entrepreneurs in Karnataka</p>
          <h1 className="text-[clamp(2.65rem,5.2vw,4.65rem)] leading-[1.055] font-extrabold tracking-[-.058em] text-ink">Know every<br className="hidden sm:block" /> approval.<br /><span className="text-brand">Miss no deadline.</span></h1>
          <p className="mt-5 max-w-[460px] text-base leading-[1.75] text-muted sm:text-[17px]">Find the licences you need, the documents to prepare, and the dates you can’t miss. One clear roadmap for starting your small business in Karnataka.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button className={primary} onClick={start}>Get my checklist <Icon name="arrow" size={18} /></button>
            <button className={secondary} onClick={demo}><Icon name="play" size={17} /> Try demo as Anil</button>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-medium text-muted"><Icon name="shield" size={17} /> Free to explore. No sign-up needed for the demo.</p>
        </div>
        <div className="isolate overflow-hidden rounded-[24px] bg-forest ring-1 ring-[#173f2d]/10 shadow-[0_18px_50px_#1e3c2424]">
          <HeroArt />
        </div>
      </section>
      <section id="how-it-works" className="scroll-mt-5 border-y border-line/80 bg-[#f3f2e9]">
        <div className="mx-auto max-w-[1328px] px-5 py-12 md:px-12 lg:py-[49px]">
          <div className="text-center">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-2.5 text-[clamp(1.85rem,4vw,2.6rem)] leading-tight font-extrabold tracking-[-.045em]">From idea to ready in three steps</h2>
            <p className="mt-3 text-[15px] text-muted">Less time visiting offices. More time building your business.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-5">
            {steps.map((step, i) => <article key={step.title} className={`${panel} relative p-5 sm:p-6`}>
              <div className={`mb-4 grid size-11 place-items-center rounded-xl ${step.tone}`}><Icon name={step.icon} size={22} /></div>
              <span className="absolute top-5 right-5 rounded-full border border-line px-2.5 py-1 text-xs font-bold tracking-wider text-muted">0{i + 1}</span>
              <h3 className="text-[17px] font-extrabold tracking-[-.025em]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </article>)}
          </div>
        </div>
      </section>
      <section id="anils-story" className="mx-auto max-w-[1328px] px-5 py-14 md:px-12 md:py-20">
        <div className="grid items-center gap-6 rounded-3xl border border-line bg-[#f5eedc] p-6 md:grid-cols-[1fr_auto] md:p-10">
          <div><Eyebrow>Anil’s story</Eyebrow><h2 className="mt-3 text-3xl font-extrabold tracking-tight">Five offices. Five lists. One missed date.</h2><p className="mt-3 max-w-[650px] leading-relaxed text-muted">That missed deadline delayed Anil’s Mysuru food-processing unit by eight months. Try his roadmap to see which approvals come first, what he needs to bring, and when to act.</p></div>
          <button className={primary} onClick={demo}>Explore Anil’s roadmap <Icon name="arrow" size={18} /></button>
        </div>
      </section>
    </main>
    <footer className="border-t border-line"><div className="mx-auto flex max-w-[1328px] flex-wrap items-center justify-between gap-3 px-5 py-5 md:px-12"><Logo onClick={() => go('home')} /><p className="text-sm text-muted">Independent guidance for small businesses in Karnataka.</p></div></footer>
  </>
}

function CalendarView({ deadlines, open }: { deadlines: { rule: Rule; due: string; status: Status }[]; open: (id: string) => void }) {
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1))
  const [day, setDay] = useState('')
  const today = dateKey(new Date())
  const offset = (month.getDay() + 6) % 7
  const length = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const key = (n: number) => dateKey(new Date(month.getFullYear(), month.getMonth(), n))
  const whatsDue = deadlines.filter(d => day ? d.due === day : d.due.startsWith(key(1).slice(0, 7)))
  const change = (delta: number) => { setDay(''); setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1)) }
  return <div className="grid items-start gap-5 xl:grid-cols-[1.35fr_1fr]">
    <div className={`${panel} min-w-0 p-3 sm:p-6`}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <button className="grid size-11 place-items-center rounded-lg border border-line hover:bg-mint" aria-label="Previous month" onClick={() => change(-1)}><Icon name="back" /></button>
        <h2 className="text-center text-lg font-extrabold">{month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</h2>
        <button className="grid size-11 place-items-center rounded-lg border border-line hover:bg-mint" aria-label="Next month" onClick={() => change(1)}><Icon name="arrow" /></button>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(label => <span className="py-2 text-xs font-bold text-muted" key={label}>{label}</span>)}
        {Array.from({ length: offset }, (_, i) => <span key={`blank-${i}`} />)}
        {Array.from({ length }, (_, i) => {
          const d = key(i + 1)
          const count = deadlines.filter(item => item.due === d).length
          return <button key={d} onClick={() => setDay(day === d ? '' : d)} aria-pressed={day === d} aria-current={today === d ? 'date' : undefined} aria-label={`${formatDate(d)}, ${count} deadline${count === 1 ? '' : 's'}`} className={`relative flex min-h-11 flex-col items-center justify-center rounded-lg text-sm font-semibold ${day === d ? 'bg-brand text-white' : today === d ? 'bg-mint text-brand' : 'hover:bg-paper'}`}>
            {i + 1}{count > 0 && <span className="absolute bottom-1.5 size-1.5 rounded-full bg-saffron" />}
          </button>
        })}
      </div>
    </div>
    <section className={`${panel} p-5`}><h2 className="text-lg font-extrabold">{day ? formatDate(day) : 'Deadlines this month'}</h2>
      <div className="mt-3">{whatsDue.length ? whatsDue.map(item => <DeadlineRow key={item.rule.id} {...item} open={open} />) : <div className="py-6 text-center"><EmptyArt /><p className="text-sm text-muted">No deadlines here. Open an approval to add a date.</p></div>}</div>
      {day && <button className="min-h-11 text-sm font-bold text-brand" onClick={() => setDay('')}>Show whole month</button>}
    </section>
  </div>
}

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}
function DeadlineRow({ rule, due, status, open }: { rule: Rule; due: string; status: Status; open: (id: string) => void }) {
  const overdue = status !== 'Approved' && due < dateKey(new Date())
  return <button className="flex min-h-14 w-full items-center justify-between gap-3 rounded-lg border-b border-line px-2 py-3 text-left hover:bg-paper" onClick={() => open(rule.id)}>
    <span className="min-w-0"><span className="block text-sm font-bold">{rule.title}</span><span className={`mt-1 flex flex-wrap items-center gap-1.5 text-sm ${overdue ? 'font-semibold text-[#a33625]' : 'text-muted'}`}>{overdue && <Icon name="clock" size={15} />}{overdue ? 'Overdue · ' : status === 'Approved' ? 'Approved · ' : ''}{formatDate(due)}</span></span><Icon name={status === 'Approved' ? 'check' : 'chevron'} size={17} />
  </button>
}

function Detail({ rule, workspace, update, busy, close, toast, error }: { rule: Rule; workspace: Workspace; update: (id: string, entry: typeof emptyEntry) => Promise<void>; busy: boolean; close: () => void; toast: string; error: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const entry = workspace.tracking[rule.id] ?? emptyEntry
  useEffect(() => {
    const modal = dialog.current
    modal?.showModal()
    return () => { modal?.close() }
  }, [])
  return <dialog ref={dialog} onCancel={e => { e.preventDefault(); close() }} aria-labelledby="detail-title" className="fixed inset-0 m-auto max-h-[86dvh] w-[min(94vw,580px)] rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-forest/50">
    <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-white p-5 sm:p-6">
      <div><Eyebrow>{phases[rule.phase]}</Eyebrow><h2 id="detail-title" className="mt-1 text-2xl font-extrabold tracking-tight">{rule.title}</h2><p className="mt-1.5 text-sm text-muted">{rule.agency}</p></div>
      <button autoFocus onClick={close} aria-label="Close approval details" className="grid size-11 shrink-0 place-items-center rounded-lg border border-line hover:bg-mint"><Icon name="close" /></button>
    </div>
    <div className="space-y-5 p-5 sm:p-6">
      <p className="text-sm leading-relaxed text-muted">{rule.why(workspace.answers)}</p>
      <fieldset disabled={busy} className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-bold">Approval status<select className={`${field} mt-2`} value={entry.status} onChange={e => void update(rule.id, { ...entry, status: e.target.value as Status })}>{statuses.map(status => <option key={status}>{status}</option>)}</select></label>
        <label className="text-sm font-bold">Your target deadline<input className={`${field} mt-2`} type="date" value={entry.due} onChange={e => void update(rule.id, { ...entry, due: e.target.value })} /></label>
      </fieldset>
      <fieldset disabled={busy}>
        <legend className="font-heading font-extrabold">Documents to prepare</legend>
        <p className="mt-1 mb-2 text-sm text-muted">{entry.checked.length} of {rule.docs.length} ready · Confirm the final list on the official portal.</p>
        {rule.docs.map((doc, i) => <label key={doc} className="flex min-h-11 items-center gap-3 border-b border-line py-2 text-sm"><input type="checkbox" className="size-5 shrink-0 accent-brand" checked={entry.checked.includes(i)} onChange={e => void update(rule.id, { ...entry, checked: e.target.checked ? [...entry.checked, i] : entry.checked.filter(n => n !== i) })} />{doc}</label>)}
      </fieldset>
      <a className={primary} href={rule.url} target="_blank" rel="noreferrer">Open official portal <Icon name="external" size={17} /></a>
      {error ? <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p> : toast && <p role="status" className="animate-pop flex items-center gap-2 rounded-lg bg-mint p-3 text-sm font-bold text-brand"><Icon name="spark" size={20} />{toast}</p>}
    </div>
  </dialog>
}

async function accountRequest(action: string, fields: Record<string, unknown> = {}) {
  const res = await fetch('/account-api', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, ...fields }) })
  const result = await res.json()
  if (!res.ok) throw new Error(result.error ?? 'Something went wrong. Please try again.')
  return result.account as Account | null
}

export default function HomePage() {
  const [view, setView] = useState<View>('home')
  const [account, setAccount] = useState<Account | null>(null)
  const [guest, setGuest] = useState<Workspace | null>(null)
  const [isDemo, setDemo] = useState(false)
  const [answers, setAnswers] = useState<string[]>([])
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState('')
  const [filter, setFilter] = useState('All statuses')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [editing, setEditing] = useState(false)
  const [returnView, setReturnView] = useState<View>('home')
  const titleRef = useRef<HTMLHeadingElement>(null)
  const mounted = useRef(false)
  const workspace = isDemo ? guest : account?.workspace ?? guest

  useEffect(() => {
    const controller = new AbortController()
    fetch('/account-api', { signal: controller.signal }).then(res => res.ok ? res.json() : null).then(data => { if (data?.account) setAccount(data.account) }).catch(() => {})
    return () => controller.abort()
  }, [])
  useEffect(() => {
    if (mounted.current) titleRef.current?.focus({ preventScroll: true })
    mounted.current = true
  }, [view, step])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3800)
    return () => window.clearTimeout(timer)
  }, [toast])

  function go(next: View) {
    setView(next); setSelected(''); setError('')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  function start(from: View = 'home', edit = false) {
    setAnswers(edit ? [...(workspace?.answers ?? [])] : [])
    setEditing(edit)
    setReturnView(from)
    setStep(0)
    go('questions')
  }
  function demo() {
    setDemo(true); setGuest(demoWorkspace()); setFilter('All statuses'); go('overview')
  }
  function openAccount(next: 'login' | 'signup') { go(next) }
  async function submitAuth(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fields = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true); setError('')
    try {
      const signedIn = await accountRequest(view, fields)
      if (!signedIn) return
      let saved = signedIn
      setAccount(signedIn)
      if (!signedIn.workspace && guest && !isDemo) {
        try { saved = await accountRequest('save', { workspace: guest }) ?? signedIn }
        catch { setToast('Your guest checklist was not saved. Open an approval to retry.') }
      }
      setAccount(saved); setDemo(false)
      if (saved.workspace || (guest && !isDemo)) go('overview')
      else { setGuest(null); start() }
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to sign in.') }
    finally { setBusy(false) }
  }
  async function signOut() {
    setBusy(true); setError('')
    try { await accountRequest('logout'); setAccount(null); setGuest(null); setDemo(false); go('home') }
    catch { setError('Could not log out. Please try again.') }
    finally { setBusy(false) }
  }
  async function save(next: Workspace, demoMode = isDemo) {
    if (!account || demoMode) { setGuest(next); return true }
    setBusy(true); setError('')
    try { setAccount(await accountRequest('save', { workspace: next })); return true }
    catch (err) { setError(err instanceof Error ? err.message : 'Could not save your changes.'); setToast('Changes were not saved.'); return false }
    finally { setBusy(false) }
  }
  async function finishQuestions() {
    const eligible = new Set(getRules(answers).map(rule => rule.id))
    const tracking = editing ? Object.fromEntries(Object.entries(workspace?.tracking ?? {}).filter(([id]) => eligible.has(id))) : {}
    const demoMode = editing && isDemo
    if (await save({ answers, tracking }, demoMode)) { setDemo(demoMode); setFilter('All statuses'); go('checklist') }
  }
  async function update(id: string, entry: typeof emptyEntry) {
    if (!workspace || busy) return
    const wasApproved = workspace.tracking[id]?.status === 'Approved'
    if (await save({ ...workspace, tracking: { ...workspace.tracking, [id]: entry } })) {
      if (!wasApproved && entry.status === 'Approved') setToast('Approval complete! Your readiness score is updated.')
    }
  }

  const notice = toast && <div role="status" className="animate-pop fixed inset-x-4 bottom-23 z-50 mx-auto flex w-fit max-w-[min(90vw,480px)] items-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-semibold text-white shadow-lg lg:bottom-6"><span className="text-[#ffd16f]"><Icon name="spark" size={18} /></span>{toast}</div>
  const wrapper = 'min-h-screen bg-paper font-sans text-ink'
  if (view === 'home') return <div className={wrapper}><Landing go={next => { if (next === 'overview' && account) { setDemo(false); setGuest(null) } if (next === 'questions') start(); else go(next) }} start={() => start()} demo={demo} signedIn={!!account} canResume={!!account?.workspace} />{notice}</div>

  if (view === 'login' || view === 'signup' || view === 'questions') {
    const question = questions[step]
    const signup = view === 'signup'
    return <div className={wrapper}>
      <header className="border-b border-line"><div className="mx-auto flex max-w-[1328px] items-center justify-between gap-3 px-5 py-3 md:px-12"><Logo onClick={() => go('home')} /><button className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand" onClick={() => view === 'questions' && step > 0 ? setStep(step - 1) : go(view === 'questions' ? returnView : 'home')}><Icon name="back" size={17} />Back</button></div></header>
      {view === 'questions' ? <main className="mx-auto max-w-[680px] px-5 py-9 sm:py-14">
        <div className="mb-6 flex items-center justify-between gap-3"><Eyebrow>Business questionnaire</Eyebrow><span className="text-sm font-semibold text-muted">{step + 1} of {questions.length}</span></div>
        <div role="progressbar" aria-label="Questionnaire progress" aria-valuenow={step + 1} aria-valuemax={questions.length} aria-valuemin={0} className="h-2 overflow-hidden rounded-full bg-[#dce7dd]"><div className="h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: `${(step + 1) / questions.length * 100}%` }} /></div>
        <h1 ref={titleRef} tabIndex={-1} className="mt-7 text-3xl font-extrabold tracking-tight outline-none sm:text-4xl">{question.title}</h1><p className="mt-3 text-muted">{question.help}</p>
        {step === 5 ? <label className="mt-6 block text-sm font-bold">District<select className={`${field} mt-2`} value={answers[step] ?? ''} onChange={e => setAnswers(prev => Object.assign([...prev], { [step]: e.target.value }))}><option value="">Choose a district</option>{question.options.map(option => <option key={option}>{option}</option>)}</select></label> : <fieldset className="mt-6 grid gap-3"><legend className="sr-only">{question.title}</legend>
          {question.options.map((option, i) => <label key={option} className={`flex min-h-15 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm font-semibold transition hover:border-brand ${answers[step] === option ? 'border-brand bg-mint' : 'border-line bg-white'}`}><input type="radio" name={`question-${step}`} value={option} checked={answers[step] === option} onChange={() => setAnswers(prev => Object.assign([...prev], { [step]: option }))} className="size-[18px] shrink-0 accent-brand" />{question.icons?.[i] && <span className="text-brand"><Icon name={question.icons[i] as IconName} /></span>}{option}</label>)}
        </fieldset>}
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        <div className="mt-6 flex justify-end"><button className={primary} disabled={!answers[step] || busy} onClick={() => step === questions.length - 1 ? void finishQuestions() : setStep(step + 1)}>{busy ? 'Saving…' : step === questions.length - 1 ? 'See my checklist' : 'Continue'} <Icon name="arrow" size={18} /></button></div>
      </main> : <main className="mx-auto max-w-[510px] px-5 py-10 sm:py-16">
        <div className={`${panel} p-6 sm:p-9`}><Eyebrow>ApprovalMitra account</Eyebrow><h1 ref={titleRef} tabIndex={-1} className="mt-2 text-3xl font-extrabold tracking-tight outline-none">{signup ? 'Create your account' : 'Welcome back'}</h1><p className="mt-3 text-sm leading-relaxed text-muted">{signup ? 'Save your checklist, document progress and deadlines across devices.' : 'Log in to pick up where you left off.'}</p>
          <form key={view} onSubmit={submitAuth} className="mt-6 grid gap-4">
            {signup && <label className="text-sm font-bold">Name<input name="name" required maxLength={70} autoComplete="name" className={`${field} mt-2`} /></label>}
            <label className="text-sm font-bold">Email address<input name="email" type="email" required maxLength={254} autoComplete="email" className={`${field} mt-2`} /></label>
            <label className="text-sm font-bold">Password<input name="password" type="password" required minLength={signup ? 8 : undefined} maxLength={128} autoComplete={signup ? 'new-password' : 'current-password'} className={`${field} mt-2`} />{signup && <span className="mt-2 block font-normal text-muted">At least 8 characters.</span>}</label>
            {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
            <button disabled={busy} className={primary}>{busy ? 'Please wait…' : signup ? 'Create account' : 'Log in'}<Icon name="arrow" size={17} /></button>
          </form>
          <p className="mt-3 text-sm text-muted">{signup ? 'Already have an account?' : 'New to ApprovalMitra?'} <button className="min-h-11 pl-1 font-bold text-brand" onClick={() => openAccount(signup ? 'login' : 'signup')}>{signup ? 'Log in' : 'Sign up'}</button></p>
        </div>
      </main>}
      {notice}
    </div>
  }

  const rules = workspace ? getRules(workspace.answers) : []
  const entry = (id: string) => workspace?.tracking[id] ?? emptyEntry
  const counts = statuses.map(status => rules.filter(rule => entry(rule.id).status === status).length)
  const approved = counts[3]
  const score = rules.length ? Math.round(approved / rules.length * 100) : 0
  const deadlines = rules.flatMap(rule => { const { due, status } = entry(rule.id); return due ? [{ rule, due, status }] : [] }).sort((a, b) => a.due.localeCompare(b.due))
  const pendingDeadlines = deadlines.filter(d => d.status !== 'Approved')
  const activeRule = rules.find(rule => rule.id === selected)
  const nav: { id: View; title: string; icon: IconName }[] = [{ id: 'overview', title: 'Overview', icon: 'grid' }, { id: 'checklist', title: 'Checklist', icon: 'list' }, { id: 'calendar', title: 'Calendar', icon: 'calendar' }]
  const navButton = (item: typeof nav[number], mobile: boolean) => <button key={item.id} onClick={() => go(item.id)} aria-current={view === item.id ? 'page' : undefined} className={`flex min-h-11 items-center justify-center gap-1 rounded-lg px-2 py-2 text-sm font-bold ${mobile ? 'flex-1 flex-col' : 'w-full justify-start gap-3 px-3'} ${view === item.id ? 'bg-mint text-brand' : 'text-muted hover:bg-[#f1f2ea]'}`}><Icon name={item.icon} size={19} />{item.title}</button>
  let cursor = 0
  const stops = counts.flatMap((count, i) => {
    const from = cursor
    cursor += count / (rules.length || 1) * 100
    return count ? [`${statusStyle[statuses[i]].color} ${from}% ${cursor}%`] : []
  })
  const filtered = (rule: Rule) => filter === 'All statuses' || entry(rule.id).status === filter

  return <div className={`${wrapper} lg:grid lg:grid-cols-[245px_minmax(0,1fr)]`}>
    <aside className="sticky top-0 hidden h-screen flex-col border-r border-line bg-white p-5 lg:flex"><Logo onClick={() => go('home')} />
      <p className="mt-10 mb-3 pl-3 text-sm font-bold text-muted">Workspace</p><nav aria-label="Workspace navigation" className="grid gap-1">{nav.map(item => navButton(item, false))}</nav>
      <div className="mt-auto border-t border-line pt-4"><div className="flex items-center gap-2 px-2 text-sm font-bold"><Icon name="user" size={19} />{isDemo ? 'Anil · Demo workspace' : account?.name ?? 'Guest workspace'}</div><button disabled={busy} onClick={() => isDemo ? go('home') : account ? void signOut() : openAccount('signup')} className="mt-2 inline-flex min-h-11 items-center px-2 text-sm font-bold text-brand">{isDemo ? 'Exit demo' : account ? 'Log out' : 'Create an account'}</button></div>
    </aside>
    <div className="min-w-0 pb-24 lg:pb-10">
      <header className="border-b border-line bg-white/65"><div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <div className="lg:hidden"><Logo onClick={() => go('home')} /></div>
        <div className="hidden items-center gap-2 text-sm font-semibold text-muted lg:flex"><Icon name="pin" size={17} /> {workspace?.answers[5] ?? 'Karnataka'}</div>
        <div className="flex items-center gap-2">{isDemo ? <span className="rounded-full bg-[#fff0d8] px-3 py-1.5 text-xs font-bold text-[#67410b]">Anil’s demo</span> : account ? <button className="min-h-11 text-sm font-bold text-brand lg:hidden" onClick={() => void signOut()} disabled={busy}>Log out</button> : <button className="min-h-11 text-sm font-bold text-brand" onClick={() => openAccount('signup')}>Save my checklist</button>}</div>
      </div></header>
      <main className="mx-auto max-w-[1180px] px-4 pt-7 sm:px-8 sm:pt-9">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div><Eyebrow>{workspace?.answers[0] ?? 'Karnataka business workspace'}</Eyebrow><h1 ref={titleRef} tabIndex={-1} className="mt-2 text-3xl font-extrabold tracking-[-.045em] outline-none sm:text-4xl">{view === 'overview' ? (isDemo ? 'Anil’s approval roadmap' : 'Your approval roadmap') : view === 'checklist' ? 'Your approval checklist' : 'Deadline calendar'}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{isDemo ? 'Anil can see what comes first, which documents are missing, and when to act. Demo dates are examples.' : view === 'calendar' ? 'Add dates in approval details to plan submissions, filings and renewals.' : 'See which approvals to check, what to prepare, and what comes next.'}</p></div>
          {workspace && <button className={secondary} onClick={() => start(view, true)}>Edit business answers</button>}
        </div>
        {!isDemo && !account && workspace && <p className="mb-5 rounded-lg border border-line bg-white p-3 text-sm text-muted">You’re exploring as a guest. <button className="min-h-11 font-bold text-brand underline" onClick={() => openAccount('signup')}>Create an account</button> to keep your changes.</p>}
        {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        {!workspace ? <section className={`${panel} p-8 text-center`}><EmptyArt /><h2 className="text-xl font-extrabold">Build your first checklist</h2><button className={`${primary} mt-5`} onClick={() => start()}>Get my checklist <Icon name="arrow" size={17} /></button></section> : <>
          {view === 'overview' && <>
            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              <section className={`${panel} p-5`}><h2 className="text-lg font-extrabold">Readiness score</h2><div className="mt-4 flex flex-wrap items-center gap-4">
                <div className="relative grid size-25 shrink-0 place-items-center" aria-label={`${score}% ready`} role="img"><svg viewBox="0 0 100 100" className="absolute size-full -rotate-90" aria-hidden="true"><circle cx="50" cy="50" r="43" fill="none" stroke="#e5eee7" strokeWidth="9" /><circle cx="50" cy="50" r="43" fill="none" stroke="#0f6b4f" strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - score} className="transition-[stroke-dashoffset] duration-500" /></svg><span className="font-heading text-2xl font-extrabold">{score}%</span></div>
                <div className="min-w-0 flex-1"><p className="text-sm font-bold">{approved} of {rules.length} approvals complete</p><p className="mt-1 text-sm text-muted">Based on approvals you mark as approved.</p></div>
              </div></section>
              <section className={`${panel} p-5`}><h2 className="text-lg font-extrabold">Approval status</h2><div className="mt-4 flex flex-wrap items-center gap-4">
                <div aria-hidden="true" className="grid size-25 shrink-0 place-items-center rounded-full" style={{ background: stops.length ? `conic-gradient(${stops.join(',')})` : '#e5eee7' }}><div className="grid size-[73px] place-items-center rounded-full bg-white font-heading text-2xl font-extrabold">{rules.length}</div></div>
                <ul className="min-w-[150px] flex-1 space-y-1">{statuses.map((status, i) => <li key={status} className="flex items-center justify-between gap-2"><StatusBadge status={status} /><span className="text-sm font-bold">{counts[i]}</span></li>)}</ul>
              </div></section>
              <section className={`${panel} p-5 md:col-span-2 2xl:col-span-1`}><h2 className="text-lg font-extrabold">Due next</h2>{pendingDeadlines.length ? <DeadlineRow {...pendingDeadlines[0]} open={setSelected} /> : <p className="mt-3 text-sm text-muted">No pending deadlines. Add a date from approval details.</p>}<button className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand" onClick={() => go('calendar')}>Open calendar <Icon name="arrow" size={17} /></button></section>
            </div>
            <section className={`${panel} mt-5 p-5 sm:p-6`}><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-extrabold">Your approval journey</h2><button className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand" onClick={() => go('checklist')}>View full checklist <Icon name="arrow" size={17} /></button></div>
              <ol className="mt-3">{phases.map((phase, i) => {
                const list = rules.filter(r => r.phase === i)
                return <li key={phase} className="relative flex gap-4 pb-5 last:pb-0">{i < phases.length - 1 && <span className="absolute top-9 bottom-0 left-[17px] w-px bg-line" />}<span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-mint text-sm font-bold text-brand">{i + 1}</span><div className="min-w-0 flex-1 pt-1.5"><h3 className="text-base font-extrabold">{phase}</h3><p className="mt-1 text-sm text-muted">{list.filter(r => entry(r.id).status === 'Approved').length} of {list.length} complete</p><div className="mt-1 flex flex-wrap gap-x-4">{list.map(rule => <button key={rule.id} onClick={() => setSelected(rule.id)} className="min-h-11 text-left text-sm font-semibold text-brand underline decoration-brand/35 underline-offset-4 hover:decoration-brand">{rule.title}</button>)}</div></div></li>
              })}</ol>
            </section>
          </>}
          {view === 'checklist' && <>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><p className="text-sm font-semibold text-muted">{rules.filter(filtered).length} of {rules.length} items shown</p><label className="flex items-center gap-2 text-sm font-bold">Filter <select value={filter} onChange={e => setFilter(e.target.value)} className={`${field} w-auto`}><option>All statuses</option>{statuses.map(status => <option key={status}>{status}</option>)}</select></label></div>
            {!rules.some(filtered) && <div className={`${panel} p-8 text-center`}><EmptyArt /><p className="text-sm text-muted">Nothing matches this status yet.</p><button className="min-h-11 text-sm font-bold text-brand" onClick={() => setFilter('All statuses')}>Clear filter</button></div>}
            {phases.map((phase, i) => {
              const list = rules.filter(rule => rule.phase === i && filtered(rule))
              if (!list.length) return null
              return <section key={phase} className="mb-6"><h2 className="mb-3 flex items-center gap-2 text-xl font-extrabold"><span className="grid size-8 place-items-center rounded-full bg-mint text-sm text-brand">{i + 1}</span>{phase}</h2>
                <div className="grid gap-3 md:grid-cols-2">{list.map(rule => <article key={rule.id} className={`${panel} flex min-w-0 flex-col p-5`}>
                  <div className="flex flex-wrap items-start justify-between gap-2"><span className="grid size-10 place-items-center rounded-lg bg-mint text-brand"><Icon name={rule.id === 'compliance' ? 'calendar' : 'building'} /></span><StatusBadge status={entry(rule.id).status} /></div><h3 className="mt-3 text-lg font-extrabold">{rule.title}</h3><p className="mt-1 text-sm font-semibold text-muted">{rule.agency}</p><p className="mt-3 mb-4 flex-1 text-sm leading-relaxed text-muted">{rule.why(workspace.answers)}</p>
                  <div className="flex flex-wrap items-center justify-between gap-x-2 border-t border-line pt-2"><span className="inline-flex items-center gap-1.5 text-sm text-muted"><Icon name="clock" size={16} />{rule.timing}</span><button onClick={() => setSelected(rule.id)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-brand" aria-label={`View details for ${rule.title}`}>View details <Icon name="chevron" size={16} /></button></div>
                </article>)}</div>
              </section>
            })}
          </>}
          {view === 'calendar' && <CalendarView deadlines={deadlines} open={setSelected} />}
          <p className="mt-7 text-sm leading-relaxed text-muted">Planning guidance only. Requirements, processing times and official dates can vary by activity and location. Confirm them with the issuing authority.</p>
        </>}
      </main>
    </div>
    <nav aria-label="Workspace navigation" className="fixed inset-x-0 bottom-0 z-20 flex gap-1 border-t border-line bg-white px-3 pt-1 pb-[max(.25rem,env(safe-area-inset-bottom))] lg:hidden">{nav.map(item => navButton(item, true))}</nav>
    {activeRule && workspace && <Detail key={activeRule.id} rule={activeRule} workspace={workspace} update={update} busy={busy} toast={toast} error={error} close={() => { setSelected(''); setError('') }} />}
    {!activeRule && notice}
  </div>
}
