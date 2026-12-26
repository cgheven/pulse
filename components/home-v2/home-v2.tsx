'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import PricingV2 from '@/components/home-v2/pricing-v2'
import {
  ART,
  C,
  HOME_V2_FAQS,
  HOURS,
  INFO,
  type PathSpec,
  type PropertyType,
  type RoomKey,
  ROOFS,
  raw,
  sh,
  TALK,
  TYPES,
  usd,
} from '@/components/home-v2/data'
import { trackFaqOpened, trackStartTrial, trackWhatsappDemo } from '@/lib/analytics'
import { ENTERPRISE_FROM_PROPERTIES, TRIAL_DAYS } from '@/lib/pricing'
import { buildSignupUrl, buildWhatsAppUrl, BOOK_DEMO_CALENDAR_URL } from '@/lib/site'

function Paths({ list }: { list: PathSpec[] }) {
  return (
    <>
      {list.map((s, i) => (
        <path key={i} d={s.d} fill={s.f} stroke={s.k} strokeWidth={s.w} strokeLinejoin="round" />
      ))}
    </>
  )
}

type State = {
  type: PropertyType
  n: number
  name: string
  sel: number
  act: Record<number, string>
  lang: string
  ask: number
  hour: number
  lit: boolean
  open: RoomKey
  p: number
  yearly: boolean
}

const { N, W, D, O, Y, G, L } = C

export default function HomeV2() {
  const [s, setS] = useState<State>({
    type: '',
    n: 15,
    name: '',
    sel: 2,
    act: {},
    lang: 'en',
    ask: 0,
    hour: 0,
    lit: false,
    open: 'rent',
    p: 1,
    yearly: false,
  })
  const touchedRef = useRef(false)

  const patch = (o: Partial<State>) => setS((prev) => ({ ...prev, ...o }))
  const set = (o: Partial<State>) => () => patch(o)
  const act = (i: number, v: string, extra?: Partial<State>) => () =>
    setS((prev) => ({ ...prev, act: { ...prev.act, [i]: v }, ...(extra || {}) }))

  // Day scene auto-lights ~1.5s after it scrolls into view, unless the visitor has
  // already toggled it or prefers reduced motion.
  useEffect(() => {
    const el = document.getElementById('day')
    let timer: ReturnType<typeof setTimeout>
    const on = () => {
      if (!touchedRef.current) setS((prev) => ({ ...prev, lit: true }))
    }
    if (!el || typeof IntersectionObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      on()
      return
    }
    const io = new IntersectionObserver(
      (list) => {
        if (list.some((x) => x.isIntersecting)) {
          io.disconnect()
          timer = setTimeout(on, 1500)
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearTimeout(timer)
    }
  }, [])

  // ---- derived values (ported from the mockup's renderVals) ----
  const T = TYPES[s.type]
  const night = s.type === 'Guesthouse'
  const bunks = s.type === 'Hostel' || s.type === 'PG'
  const P = night ? 40 : 250
  const rate = night ? '$40 a night' : '$250 a month'
  const dueWord = night ? 'stay' : 'rent'
  const unit = bunks ? 'beds' : 'rooms'
  const one = bunks ? 'bed' : 'room'
  const One = bunks ? 'Bed' : 'Room'

  const n = s.n
  const small = n > 15
  const c = small ? 8 : n <= 4 ? n : 5
  const shown = Math.min(n, 40)
  const rows = Math.ceil(shown / c)
  const st = (i: number): string => (s.act[i] === 'paid' ? 'paid' : raw(i) === 'due' || raw(i) === 'free' ? raw(i) : 'paid')
  const no = (i: number): string => (i < 40 ? String((rows - Math.floor(i / c)) * 100 + (i % c) + 1) : String(601 + i - 40))
  const all = Array.from({ length: n }, (_, i) => i)
  const by = {
    paid: all.filter((i) => st(i) === 'paid'),
    due: all.filter((i) => st(i) === 'due'),
    free: all.filter((i) => st(i) === 'free'),
  }
  const fill: Record<string, string> = { free: D, due: O, paid: Y }

  const windows = all.slice(0, shown).map((i) => {
    const k = st(i)
    const pic =
      k === 'free'
        ? bunks
          ? 'freebunk'
          : 'free'
        : k === 'due'
          ? 'due'
          : raw(i) === 'due' || (bunks && raw(i) !== 'lamp')
            ? bunks
              ? 'bunk'
              : 'person'
            : raw(i)
    const tag = s.act[i] === 'sent' ? ART.sent : s.act[i] === 'visit' ? ART.visit : []
    const kLabel: Record<string, string> = { free: 'free', due: `${dueWord} due`, paid: 'paid' }
    return {
      label: `${One} ${no(i)}, ${kLabel[k]}`,
      on: i === s.sel,
      tab: small ? -1 : 0,
      bg: fill[k],
      art: ART[pic].concat(tag),
      ring: i === s.sel ? '0 0 0 3px #ffffff, 0 0 0 6px #1d4ed8' : 'inset 0 -4px 0 rgba(11,31,75,.18)',
      pick: set({ sel: i }),
    }
  })

  const sel = s.sel < n ? s.sel : 0
  const k = st(sel)
  const a = s.act[sel]
  const num = no(sel)
  const next = by.due.find((i) => i !== sel)

  type Chat = { who1: string; msg1: string; who2: string; msg2: string; btn: string; go: () => void; flip?: boolean }
  let chat: Chat
  const payer = night ? 'guests' : 'residents'
  const payer1 = night ? 'guest' : 'resident'
  const dueN = by.due.length
  if (k === 'due' && a !== 'sent')
    chat = {
      who1: 'You',
      msg1: night ? 'How much is still owed from stays?' : 'How much rent is outstanding this month?',
      who2: 'Ask Pulse',
      msg2: `${dueN} ${dueN === 1 ? payer1 + ' has' : payer + ' have'} not paid yet. Total pending: ${usd(dueN * P)}. Shall I send ${dueN === 1 ? 'a reminder' : 'reminders'}?`,
      btn: dueN === 1 ? 'Send reminder' : 'Send reminders',
      // Mark every due room as reminded, so "sent to all" matches what the building shows.
      go: () => setS((prev) => ({ ...prev, act: { ...prev.act, ...Object.fromEntries(by.due.map((i) => [i, 'sent'])) } })),
    }
  else if (k === 'due')
    chat = {
      who1: 'You',
      msg1: dueN === 1 ? 'Yes, send it.' : 'Yes, send reminders.',
      who2: 'Ask Pulse',
      msg2: `Reminders sent to all ${dueN} ${dueN === 1 ? payer1 : payer}.`,
      btn: 'Record a payment',
      go: act(sel, 'paid'),
    }
  else if (a === 'paid')
    chat = { who1: 'You', msg1: `${One} ${num} paid ${usd(P)}.`, who2: 'Ask Pulse', msg2: 'Recorded. The receipt is on its way to them.', btn: next !== undefined ? `Next: ${one} ${no(next)}` : by.free.length ? `Now fill a free ${one}` : '', go: set({ sel: next !== undefined ? next : by.free[0] }) }
  else if (k === 'free' && a !== 'visit')
    chat = { who1: 'New enquiry', msg1: `Hi, is any ${one} free?`, who2: 'AI Receptionist', msg2: `Yes, ${one} ${num} is free. It is ${rate}. Here are the photos.`, btn: 'See what happens next', go: act(sel, 'visit') }
  else if (k === 'free')
    chat = { who1: 'New enquiry', msg1: "I like it. I'm Sara. Can I visit tomorrow?", who2: 'AI Receptionist', msg2: 'Thanks, Sara. I have saved your details and our team will confirm a time.', btn: by.due.length ? `Now check the ${dueWord}` : '', go: set({ sel: by.due[0] }) }
  else chat = { who1: 'You', msg1: `Did ${one} ${num} pay?`, who2: 'Ask Pulse', msg2: `Yes, ${usd(P)}. They have the receipt.`, btn: by.due.length ? "Show who hasn't" : '', go: set({ sel: by.due[0] }) }
  if (chat.flip) chat = { ...chat, who1: chat.who2, msg1: chat.msg2, who2: chat.who1, msg2: chat.msg1 }
  const mine = (w: string) => ['You', 'AI Receptionist', 'Sent from your number'].includes(w)
  const sideAlign = (o: boolean) => (o ? 'flex-end' : 'flex-start')
  const sideBg = (o: boolean) => (o ? C.greenSent : W)
  const chatEnd = !chat.btn
  // The AI party in the current exchange, shown in the chat header so it reads as a real thread.
  const assistant = [chat.who1, chat.who2].includes('AI Receptionist') ? 'AI Receptionist' : 'Ask Pulse'

  const setRooms = (v: number) => {
    const q = Math.max(3, s.p, Math.min(100, v))
    if (q !== n) setS((prev) => ({ ...prev, n: q, act: {}, sel: 2 }))
  }
  const cyc = (listOf: number[]) => () => {
    if (listOf.length) {
      const vis = listOf.filter((i) => i < 40)
      const l = vis.length ? vis : listOf
      patch({ sel: l[(l.indexOf(sel) + 1) % l.length] })
    }
  }
  // At-a-glance status summary for the building: count, label and status colour per state.
  const glance = ([
    ['paid', 'Paid', '#9a7a12'],
    ['due', night ? 'Owing' : 'Rent due', C.R],
    ['free', 'Free', C.muted2],
  ] as const).map(([x, label, color]) => ({ count: by[x].length, label, color, on: k === x, pick: cyc(by[x]) }))

  const nm = s.name.trim()
  const sign = nm || (s.type ? `Your ${s.type === 'Co-living' ? 'co-living space' : s.type === 'HMO' || s.type === 'PG' ? s.type : s.type.toLowerCase()}` : 'Your property')
  const touchedState = n !== 15 || s.type
  const waText =
    'Hi, I want to start.' +
    (nm ? ` Property: ${nm}.` : '') +
    (s.type ? ` Type: ${s.type}.` : '') +
    (touchedState || nm ? `${bunks ? ' Beds: ' : ' Rooms: '}${n}.` : '') +
    (s.p > 1 ? ` Properties: ${s.p}.` : '')
  const waLink = buildWhatsAppUrl(waText)
  const talk = TALK[s.lang]
  const listStr = (l: number[]) => l.slice(0, 3).map(no).join(', ') + (l.length > 3 ? ` and ${l.length - 3} more` : '')
  const roomsWord = (x: number) => `${x} ${x === 1 ? one : unit}`
  const Q: [string, string][] = [
    ['How much is collected?', `${usd(by.paid.length * P)} from ${roomsWord(by.paid.length)}. ${by.due.length ? `${usd(by.due.length * P)} is still to come.` : 'Nothing is left to collect.'}`],
    ["Who hasn't paid?", by.due.length ? `${roomsWord(by.due.length)}: ${listStr(by.due)}.` : 'Everyone has paid.'],
    [`Which ${unit} are free?`, by.free.length ? `${roomsWord(by.free.length)}: ${listStr(by.free)}.` : 'None. You are full.'],
    ['How full are we?', `${n - by.free.length} of ${n} ${unit}. That is ${Math.round(((n - by.free.length) / n) * 100)}%.`],
  ]

  const waLabel = nm ? `Set up ${nm}` : touchedState ? `Set up my ${n} ${unit}` : 'Set up on WhatsApp'
  const endLabel = nm ? `Set up ${nm}` : `Set up my ${s.type ? { HMO: 'HMO', 'Co-living': 'co-living space', Hostel: 'hostel', PG: 'PG', Guesthouse: 'guesthouse' }[s.type] : 'property'}`
  const finale = nm ? `Open ${nm} today` : 'Open your doors today'
  const hint = !by.due.length
    ? 'Everyone has paid. Imagine that in your own building.'
    : `Yellow is paid, orange owes ${night ? 'money' : 'rent'}, dark is free. ${k !== 'due' ? 'Tap an orange one.' : a === 'sent' ? 'Reminders are out. Now record a payment.' : `Tap "${dueN === 1 ? 'Send reminder' : 'Send reminders'}".`}`

  // ---- day scene ----
  const h = s.hour
  const lit = s.lit
  const dark = h === 0 || h === 3
  const DOT = '#d5deec'
  const DIM = '#8f8258'
  const wx = (i: number) => 197 + (i % 5) * 67.5
  const wy = (i: number) => 134 + Math.floor(i / 5) * 72
  const dayWin = Array.from({ length: 10 }, (_, i) => {
    let f: string = D
    let t = ''
    const none = i === 3 || i === 7
    if (h === 0) f = none ? '#13224a' : lit ? Y : DIM
    if (h === 1) {
      f = lit ? (none ? D : i === 1 || i === 9 ? O : Y) : DOT
      t = lit ? '' : '?'
    }
    if (h === 2) {
      f = lit ? (none ? D : Y) : DOT
      t = lit ? (none ? '' : '$15') : '?'
    }
    if (h === 3) f = none ? '#13224a' : lit ? Y : DIM
    return { d: `M${wx(i)} ${wy(i)}h56v58h-56Z`, f, t, x: wx(i) + 28, y: wy(i) + 37 }
  })
  const box = (x: number, y: number, w: number, hh: number, f: string) =>
    sh(`M${x + 10} ${y}h${w - 20}q10 0 10 10v${hh - 20}q0 10-10 10h-${w - 20}q-10 0-10-10v-${hh - 20}q0-10 10-10Z`, f)
  type Word = { x: number; y: number; t: string; a: 'start' | 'middle' | 'end'; s: number; c: string }
  const tx = (x: number, y: number, t: string, o?: Partial<Word>): Word => ({ x, y, t, a: 'middle', s: 22, c: N, ...(o || {}) })
  const guest = [sh('M600 330a15 15 0 1 0 30 0 15 15 0 1 0-30 0ZM588 400c0-34 10-48 27-48s27 14 27 48Z', dark ? L : N)]
  let props: PathSpec[] = []
  let words: Word[] = []
  if (h === 0) {
    props = guest.concat([box(544, 232, 174, 48, W)])
    words = [tx(631, 263, 'Any room free?')]
    if (lit) {
      props.push(box(2, 196, 172, 80, '#b9ecc7'))
      words.push(tx(88, 229, 'Yes, 2 rooms.'), tx(88, 258, 'See photos'))
    } else words.push(tx(618, 306, 'No reply', { c: '#ffd566' }))
  }
  if (h === 1) {
    if (lit) {
      props = [box(552, 150, 160, 80, W)]
      words = [tx(632, 183, '6 paid'), tx(632, 212, '2 due')]
    } else {
      props = [box(2, 128, 110, 48, W), box(44, 186, 130, 48, '#b9ecc7'), box(2, 244, 172, 48, W), box(546, 158, 172, 48, W), box(566, 216, 128, 48, '#b9ecc7')]
      words = [tx(57, 160, 'Paid?'), tx(109, 218, 'I sent it'), tx(88, 276, 'Which month?'), tx(632, 190, 'Next week ok?'), tx(630, 248, 'Hello?')]
    }
  }
  if (h === 2) {
    props = [sh('M22 170h116v150l-14-10-15 10-15-10-14 10-15-10-14 10-15-10-14 10Z', W), sh('M40 204h80M40 222h56', '', '#46557c', 4)]
    words = [tx(80, 194, 'Bill', { s: 18 }), tx(80, 272, '$120', { s: 34 })]
    if (lit) {
      props.push(box(550, 180, 164, 80, W))
      words.push(tx(632, 213, '8 people'), tx(632, 242, '$15 each'))
    } else {
      props.push(box(544, 180, 174, 48, W))
      words.push(tx(631, 212, 'Why so much?'))
    }
  }
  if (h === 3) {
    if (lit) {
      props = [box(550, 160, 164, 100, W)]
      words = [tx(632, 193, 'Profit'), tx(632, 238, '$1,840', { s: 36, c: G })]
    } else {
      props = [sh('M10 170h144v130H10Z', W), sh('M10 200h144M10 226h144M10 252h144M10 278h144M58 170v130M106 170v130', '', '#7f8fb3', 2.5)]
      words = [tx(34, 193, '?'), tx(82, 219, '?'), tx(130, 245, '?'), tx(34, 271, '?'), tx(82, 296, '?')]
    }
  }
  const H = HOURS[h]
  const mk = (on: boolean, title: string, line2: string, val: boolean) => ({
    on,
    title,
    line2,
    pick: () => {
      touchedRef.current = true
      patch({ lit: val })
    },
    bg: on ? (val ? Y : D) : 'transparent',
    fg: on && val ? N : W,
    line: on ? (val ? Y : W) : '#46557c',
    knob: val ? 8 : 28,
    kc: val ? '#ffbe1a' : '#46557c',
  })
  const sides = [mk(!lit, 'Without PulseHub', H.no, false), mk(lit, 'With PulseHub', H.yes, true)]
  const sky = ['#0b1f4b', '#bfe0ff', '#ffdcb0', '#1c2f63'][h]
  const skyInk = dark ? W : N
  const orb = dark ? '#fff3cf' : h === 1 ? '#ffbe1a' : C.R
  const orbX = [90, 90, 620, 640][h]
  const door = h === 0 && lit ? '#ffbe1a' : '#1d4ed8'
  const sceneLabel = `${H.time}, ${H.what}. ${lit ? `With PulseHub: ${H.yes}` : `Without PulseHub: ${H.no}`}`
  const skyRoof = dark ? ROOFS[s.type].map((x) => ({ ...x, f: x.f === N ? L : x.f, k: x.k === N ? L : x.k })) : ROOFS[s.type]

  // ---- "look inside" rooms ----
  const kk: Record<string, { on: boolean; bg: string; ring: string; pick: () => void }> = {}
  ;(Object.keys(INFO) as RoomKey[]).forEach((x) => {
    const on = s.open === x
    const inType = !T.on.length || T.on.includes(x)
    kk[x] = {
      on,
      bg: on || (T.on.length && inType) ? Y : T.on.length ? '#dbe7f6' : '#fff3d1',
      ring: on ? 'inset 0 0 0 5px #1d4ed8' : 'none',
      pick: set({ open: x }),
    }
  })
  const info = { a: '', b: '', altA: '', altB: '', ...INFO[s.open] }
  const houseNote = T.many ? `${T.many} usually start in the lit rooms.` : 'Tap a room to see what it does.'
  const rate1 = rate
  const rate2 = night ? '$25 a night' : '$160 a month'

  const roof = ROOFS[s.type]

  // ---- pricing shared-state setters (pricing is per property, so these only move p) ----
  const lessProperty = () => patch({ p: Math.max(1, s.p - 1) })
  const moreProperty = () => patch({ p: Math.min(ENTERPRISE_FROM_PROPERTIES, s.p + 1) })
  const pickProperties = (q: number) => patch({ p: q })

  const scoped = `
.homev2 .cta{transition:transform .15s}.homev2 .cta:hover{transform:translateY(-2px)}
.homev2 .win-v2{transition:background .45s}.homev2 .sky-v2{transition:background .6s}
.homev2 button:focus-visible,.homev2 a:focus-visible,.homev2 summary:focus-visible,.homev2 input:focus-visible,.homev2 select:focus-visible{outline:3px solid #1d4ed8;outline-offset:3px}
.homev2 .slide-v2{accent-color:#0b1f4b;height:44px;width:100%;margin:0;cursor:pointer}
.homev2 .hero-v2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"copy build" "form build" "cta build";grid-template-rows:auto auto 1fr;column-gap:64px;row-gap:26px}
.homev2 summary.sum-v2{cursor:pointer;list-style:none}.homev2 summary.sum-v2::-webkit-details-marker{display:none}
.homev2 details[open] .plus{transform:rotate(45deg)}
@media (max-width:800px){.homev2 .hero-v2{grid-template-columns:minmax(0,1fr);grid-template-areas:"copy" "form" "build" "cta";grid-template-rows:none;row-gap:18px}.homev2 .herocta-v2{padding:26px 0 34px}}
@media (max-width:640px){.homev2 .scene-v2{width:calc(100% + 40px);margin:0 -20px}.homev2 .floor-v2{grid-template-columns:repeat(2,minmax(0,1fr))}.homev2 .fline{display:none}.homev2 .room-v2{min-height:128px}.homev2 .two{display:none}}
@media (prefers-reduced-motion:reduce){.homev2 .cta,.homev2 .win-v2,.homev2 .sky-v2{transition:none}.homev2 .cta:hover{transform:none}}
`

  const typeButtons = (Object.keys(TYPES) as PropertyType[]).filter(Boolean).map((l) => ({
    label: l,
    on: l === s.type,
    bg: l === s.type ? N : W,
    fg: l === s.type ? W : N,
    pick: () => patch({ type: l, open: TYPES[l].on[0] as RoomKey }),
  }))

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: scoped }} />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden" style={{ background: C.sky }}>
        <svg aria-hidden="true" viewBox="0 0 1280 260" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[260px] w-full" fill={C.skyDeep}>
          <path d="M0 260V130h90V90h110v170ZM215 260V60l60-40 60 40v200ZM350 260V150h130v110ZM500 260V100h80v-30h70v190ZM1090 260V80l55-36 55 36v180ZM1210 260V140h70v120Z" />
        </svg>
        <div className="hero-v2 relative mx-auto max-w-[1200px] px-5 pb-0 pt-[22px]">
          <div className="flex min-w-0 flex-col gap-[18px]" style={{ gridArea: 'copy', paddingTop: 'clamp(0px, 2vw, 22px)' }}>
            <h1 className="m-0 font-gabarito font-extrabold leading-none tracking-[-0.02em] text-balance" style={{ fontSize: 'clamp(42px, 5.3vw, 68px)' }}>
              {night ? 'Fill rooms and track payments from WhatsApp' : 'Fill beds and track rent from WhatsApp'}
            </h1>
            <p aria-live="polite" className="m-0 max-w-[500px] leading-[1.45]" style={{ fontSize: 'clamp(18px, 1.6vw, 21px)' }}>
              {T.sub}
            </p>
          </div>

          <div className="flex min-w-0 max-w-[520px] flex-col gap-3" style={{ gridArea: 'form' }}>
            <div className="font-bold" id="whatrun">
              What do you run?
            </div>
            <div role="group" aria-labelledby="whatrun" className="flex flex-wrap gap-1.5">
              {typeButtons.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={t.pick}
                  aria-pressed={t.on}
                  className="min-h-11 rounded-full px-4 py-2 text-base font-bold"
                  style={{ background: t.bg, color: t.fg }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2.5">
              <label htmlFor="rooms" className="min-w-[92px] flex-none leading-[1.1]">
                <span className="font-gabarito text-[30px] font-extrabold">{n}</span> {unit}
              </label>
              <button type="button" onClick={() => setRooms(n - 1)} aria-label="One fewer" className="h-11 min-w-11 rounded-xl bg-white text-2xl font-bold leading-none" style={{ color: N }}>
                −
              </button>
              <input id="rooms" className="slide-v2 min-w-0 flex-1" type="range" min={3} max={100} value={n} onChange={(e) => setRooms(Number(e.target.value))} />
              <button type="button" onClick={() => setRooms(n + 1)} aria-label="One more" className="h-11 min-w-11 rounded-xl bg-white text-2xl font-bold leading-none" style={{ color: N }}>
                +
              </button>
            </div>
          </div>

          <div className="herocta-v2 flex min-w-0 flex-col gap-3.5 pb-[34px]" style={{ gridArea: 'cta' }}>
            <div className="flex max-w-[420px] flex-col gap-1.5">
              <label htmlFor="pname" className="font-bold">
                Name it, and see it on the sign
              </label>
              <input
                id="pname"
                type="text"
                maxLength={24}
                autoComplete="off"
                placeholder="For example, Green House"
                value={s.name}
                onChange={(e) => patch({ name: e.target.value })}
                className="box-border h-[52px] w-full rounded-xl bg-white px-4"
                style={{ border: `2px solid ${N}`, color: N }}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                className="cta rounded-[14px] px-[26px] py-4 text-[19px] font-bold no-underline"
                style={{ background: C.cta, color: N }}
                href={buildSignupUrl()}
                onClick={() => trackStartTrial('hero')}
              >
                Start {TRIAL_DAYS.full_pms}-day free trial
              </a>
              <a
                className="cta inline-flex items-center gap-2.5 rounded-[14px] bg-white px-5 py-4 text-[18px] font-bold leading-[1.25] no-underline"
                style={{ color: N }}
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsappDemo('hero')}
              >
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill={G} className="flex-none">
                  <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z" />
                </svg>
                {waLabel}
              </a>
            </div>
            <div className="text-[17px] font-medium">No card needed. Works on any phone.</div>
          </div>

          {/* interactive building */}
          <div className="mx-auto flex min-w-0 w-full max-w-[560px] flex-col justify-end" style={{ gridArea: 'build' }}>
            <div className="mb-3.5 flex flex-col gap-2.5">
              {/* WhatsApp-style chat header, so the exchange reads as a real thread */}
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full" style={{ background: G }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z" />
                  </svg>
                </span>
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="font-gabarito text-[17px] font-extrabold">{assistant}</span>
                  <span className="text-[13px]" style={{ color: C.muted }}>
                    WhatsApp assistant
                  </span>
                </span>
                <span className="ml-auto flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-bold" style={{ background: C.greenPale, color: '#14583a' }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: G }} />
                  Online
                </span>
              </div>
              <div aria-live="polite" className="flex min-h-[150px] flex-col justify-end gap-2 text-base leading-[1.35]">
              <div style={{ alignSelf: sideAlign(mine(chat.who1)), maxWidth: '84%', background: sideBg(mine(chat.who1)), borderRadius: 16, padding: '9px 15px' }}>
                <div className="text-[14px] font-bold" style={{ color: C.muted2 }}>
                  {chat.who1}
                </div>
                {chat.msg1}
              </div>
              <div style={{ alignSelf: sideAlign(mine(chat.who2)), maxWidth: '84%', background: sideBg(mine(chat.who2)), borderRadius: 16, padding: '9px 15px' }}>
                <div className="text-[14px] font-bold" style={{ color: C.muted2 }}>
                  {chat.who2}
                </div>
                {chat.msg2}
              </div>
              {!chatEnd ? (
                <button type="button" onClick={chat.go} className="min-h-12 self-center rounded-full px-6 py-2.5 text-[17px] font-bold text-white" style={{ background: N }}>
                  {chat.btn}
                </button>
              ) : (
                <a className="cta self-center rounded-full px-6 py-3 text-[17px] font-bold no-underline" style={{ background: C.cta, color: N }} href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsappDemo('hero')}>
                  {endLabel}
                </a>
              )}
              </div>
              <div className="text-center text-[13px]" style={{ color: C.muted }}>
                Illustrative conversation.
              </div>
            </div>
            <svg aria-hidden="true" viewBox="0 0 500 64" className="block w-full">
              <Paths list={roof} />
            </svg>
            <div className="flex flex-col gap-3 bg-white px-4 pt-3">
              <div className="[overflow-wrap:anywhere] rounded-lg px-3 py-[5px] text-center font-gabarito text-[20px] font-bold leading-[1.3] text-white" style={{ background: N }}>
                {sign}
              </div>
              {/* At a glance: big status numbers so the building reads as a live status board */}
              <div className="grid grid-cols-3 gap-2">
                {glance.map((g) => (
                  <button
                    key={g.label}
                    type="button"
                    onClick={g.pick}
                    aria-pressed={g.on}
                    className="rounded-xl py-2 text-center transition-colors"
                    style={{ background: g.on ? C.sky : C.mist }}
                  >
                    <div className="font-gabarito text-[26px] font-extrabold leading-none" style={{ color: g.color }}>
                      {g.count}
                    </div>
                    <div className="mt-1 text-[13px] font-semibold" style={{ color: C.muted2 }}>
                      {g.label}
                    </div>
                  </button>
                ))}
              </div>
              <div className="grid" style={{ gridTemplateColumns: `repeat(${c}, minmax(0, 1fr))`, gap: small ? '6px' : '10px' }}>
                {windows.map((r, i) => (
                  <button
                    key={i}
                    type="button"
                    className="win-v2 relative overflow-hidden p-0"
                    onClick={r.pick}
                    aria-label={r.label}
                    aria-pressed={r.on}
                    tabIndex={r.tab}
                    style={{ height: small ? '43px' : '70px', borderRadius: '7px 7px 3px 3px', background: r.bg, boxShadow: r.ring, cursor: 'pointer' }}
                  >
                    <svg aria-hidden="true" viewBox="0 0 80 72" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full">
                      <Paths list={r.art} />
                    </svg>
                  </button>
                ))}
              </div>
              {n > 40 ? <div className="-my-1 text-center text-base font-bold">{`+ ${n - 40} more ${unit}`}</div> : null}
              <div className="flex items-end gap-3">
                <svg aria-hidden="true" viewBox="0 0 60 72" className="block w-[54px] flex-none">
                  <path d="M0 72V8a8 8 0 0 1 8-8h44a8 8 0 0 1 8 8v64Z" fill={N} />
                  <path d="M8 72V10h44v62Z" fill="#1d4ed8" />
                  <circle cx="44" cy="44" r="3.5" fill="#ffbe1a" />
                  <path d="M16 18h28v14H16Z" fill={C.sky} />
                </svg>
                <div className="min-w-0 flex-1 pb-3 text-[15px] font-semibold leading-snug" style={{ color: C.muted2 }}>
                  Tap a room, or a status above, to see what PulseHub shows you.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div aria-live="polite" className="px-5 py-3.5 text-center text-[17px] font-medium text-white" style={{ background: N }}>
        {hint}
      </div>

      {/* ===== WHATSAPP AI ===== */}
      <section id="whatsapp" className="mx-auto flex max-w-[1200px] scroll-mt-12 flex-col gap-10 px-5" style={{ paddingTop: 'clamp(64px, 8vw, 112px)', paddingBottom: 'clamp(64px, 8vw, 112px)' }}>
        <div className="flex max-w-[760px] flex-col gap-3.5">
          <h2 className="m-0 font-gabarito font-extrabold leading-[1.04] tracking-[-0.015em] text-balance" style={{ fontSize: 'clamp(36px, 4.6vw, 58px)' }}>
            AI that answers WhatsApp while you sleep
          </h2>
          <p className="m-0 text-[20px]" style={{ color: C.muted }}>
            It works on your own number. Nothing new for your residents to install.
          </p>
        </div>
        <div className="flex flex-wrap items-stretch gap-5">
          {/* New guests */}
          <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-5 rounded-[28px]" style={{ background: C.greenPale, padding: 'clamp(20px, 3vw, 36px)' }}>
            <div>
              <h3 className="m-0 font-gabarito text-[32px] font-extrabold leading-[1.1]">For new guests</h3>
              <p className="mt-2">Answers with free rooms, prices and photos, 24 hours a day. Saves every name for your team.</p>
            </div>
            <div role="group" aria-label="Language" className="flex flex-wrap gap-1.5">
              {Object.keys(TALK).map((x) => {
                const on = x === s.lang
                return (
                  <button key={x} type="button" onClick={() => patch({ lang: x })} aria-pressed={on} lang={TALK[x].code} className="min-h-11 rounded-full px-[18px] py-2 text-base font-bold" style={{ background: on ? N : W, color: on ? W : N }}>
                    {TALK[x].label}
                  </button>
                )
              })}
            </div>
            <div className="flex min-h-[330px] flex-1 flex-col justify-center gap-3 leading-[1.45]">
              <div className="self-start text-[15px] font-bold" style={{ color: '#14583a' }}>
                New enquiry, 2:04 am
              </div>
              <div className="flex max-w-[88%] flex-col gap-2 self-start bg-white px-[15px] py-3" style={{ borderRadius: '16px 16px 16px 4px' }}>
                <svg role="img" aria-label="Voice note" width="150" height="26" viewBox="0 0 150 28" stroke={G} strokeWidth="3" strokeLinecap="round">
                  <path d="M3 12v4M11 8v12M19 4v20M27 9v10M35 12v4M43 6v16M51 2v24M59 8v12M67 11v6M75 5v18M83 9v10M91 12v4M99 7v14M107 3v22M115 9v10M123 12v4M131 8v12M139 11v6M147 13v2" />
                </svg>
                <div lang={talk.code} dir={talk.dir}>
                  {talk.q(bunks)}
                </div>
              </div>
              <div lang={talk.code} dir={talk.dir} className="max-w-[88%] self-end px-[15px] py-3" style={{ background: C.greenMid, borderRadius: '16px 16px 4px 16px' }}>
                {talk.a(night, bunks)}
              </div>
              <div aria-hidden="true" className="flex gap-1.5 self-end">
                <svg width="104" height="74" viewBox="0 0 112 80">
                  <rect width="112" height="80" rx="12" fill={C.sky} />
                  <path d="M12 62V34M12 54h88v10M100 54v-6a8 8 0 0 0-8-8H36v14" stroke={N} strokeWidth="5" fill="none" />
                  <rect x="62" y="10" width="28" height="20" rx="3" fill="#ffffff" />
                </svg>
                <svg width="104" height="74" viewBox="0 0 112 80">
                  <rect width="112" height="80" rx="12" fill="#ffe3a0" />
                  <path d="M14 48h52M20 48v20M60 48v20" stroke={N} strokeWidth="5" />
                  <path d="M80 68V50h16v18M76 50h24" stroke={N} strokeWidth="5" fill="none" />
                  <path d="M28 48V30h22v18Z" fill="#ffffff" />
                </svg>
              </div>
              <div className="self-center rounded-full px-[18px] py-2 text-base font-semibold text-white" style={{ background: N }}>
                Details saved for your team
              </div>
            </div>
            <div className="text-base">It reads messages and voice notes in 40+ languages, including these.</div>
          </div>

          {/* Ask Pulse */}
          <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-5 rounded-[28px]" style={{ background: C.sky, padding: 'clamp(20px, 3vw, 36px)' }}>
            <div>
              <h3 className="m-0 font-gabarito text-[32px] font-extrabold leading-[1.1]">For you</h3>
              <p className="mt-2">Ask Pulse knows your building. Try it on the one you made above.</p>
            </div>
            <div aria-live="polite" className="flex min-h-[190px] flex-1 flex-col justify-center gap-3">
              <div className="max-w-[84%] self-end px-[15px] py-2.5" style={{ background: C.greenMid, borderRadius: '16px 16px 4px 16px' }}>
                <div className="text-[14px] font-bold" style={{ color: '#14583a' }}>
                  You
                </div>
                {Q[s.ask][0]}
              </div>
              <div className="max-w-[84%] self-start bg-white px-[15px] py-2.5" style={{ borderRadius: '16px 16px 16px 4px' }}>
                <div className="text-[14px] font-bold" style={{ color: C.muted }}>
                  Ask Pulse
                </div>
                {Q[s.ask][1]}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {Q.map(([label], i) => {
                const on = i === s.ask
                return (
                  <button key={i} type="button" onClick={() => patch({ ask: i })} aria-pressed={on} className="min-h-[52px] rounded-[14px] px-[18px] py-3 text-left font-bold" style={{ background: on ? N : W, color: on ? W : N }}>
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== ONE DAY ===== */}
      <section id="day" className="sky-v2 scroll-mt-12" style={{ background: sky, color: skyInk }}>
        <div className="mx-auto flex max-w-[1200px] flex-col gap-[22px] px-5 pt-[clamp(56px,6vw,72px)]">
          <h2 className="m-0 font-gabarito font-extrabold leading-[1.04] tracking-[-0.015em] text-balance" style={{ fontSize: 'clamp(36px, 4.6vw, 58px)' }}>
            One building, one day
          </h2>
          <div role="group" aria-label="Time of day" className="grid max-w-[760px] gap-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 44%), 1fr))' }}>
            {HOURS.map((hr, i) => {
              const on = i === h
              return (
                <button key={i} type="button" onClick={() => { touchedRef.current = true; patch({ hour: i }) }} aria-pressed={on} className="min-h-[60px] rounded-[14px] px-3.5 py-2 text-left text-base leading-[1.25]" style={{ background: on ? '#ffbe1a' : W, color: N }}>
                  <b className="block font-gabarito text-[22px]">{hr.time}</b>
                  {hr.what}
                </button>
              )
            })}
          </div>
          <svg role="img" aria-label={sceneLabel} viewBox="0 0 720 400" className="scene-v2 block w-full" style={{ height: 'clamp(212px, 54vw, 350px)' }}>
            <circle cx={orbX} cy="64" r="30" fill={orb} />
            <svg x="180" y="72" width="360" height="46.1" viewBox="0 0 500 64">
              <Paths list={skyRoof} />
            </svg>
            <path d="M180 118h360v282H180Z" fill="#ffffff" />
            {dayWin.map((w, i) => (
              <g key={i}>
                <path className="win-v2" d={w.d} fill={w.f} />
                <text x={w.x} y={w.y} textAnchor="middle" fontSize="23" fontWeight="700" fill={N}>
                  {w.t}
                </text>
              </g>
            ))}
            <text x="360" y="302" textAnchor="middle" fontSize="22" fontWeight="700" fill={N}>
              {sign}
            </text>
            <path d="M330 400v-82h60v82Z" fill={N} />
            <path d="M337 400v-75h46v75Z" fill={door} />
            <circle cx="376" cy="364" r="3" fill="#ffbe1a" />
            {props.map((pth, i) => (
              <path key={`p${i}`} d={pth.d} fill={pth.f} stroke={pth.k} strokeWidth={pth.w} strokeLinejoin="round" />
            ))}
            {words.map((wd, i) => (
              <text key={`w${i}`} x={wd.x} y={wd.y} textAnchor={wd.a} fontSize={wd.s} fontWeight="700" fill={wd.c}>
                {wd.t}
              </text>
            ))}
          </svg>
        </div>
        <div style={{ background: N, borderTop: '2px solid #ffffff' }}>
          <div role="group" aria-label="Without or with PulseHub" className="mx-auto flex max-w-[1200px] flex-wrap gap-3 p-5">
            {sides.map((sd, i) => (
              <button key={i} type="button" onClick={sd.pick} aria-pressed={sd.on} className="win-v2 flex min-h-[104px] flex-1 basis-[300px] items-center gap-[18px] rounded-[18px] px-[22px] py-4 text-left leading-[1.4]" style={{ border: `3px solid ${sd.line}`, background: sd.bg, color: sd.fg }}>
                <svg aria-hidden="true" width="34" height="54" viewBox="0 0 34 54" className="flex-none">
                  <rect x="1.5" y="1.5" width="31" height="51" rx="8" fill="#ffffff" stroke="#46557c" strokeWidth="3" />
                  <rect x="9" y={sd.knob} width="16" height="18" rx="4" fill={sd.kc} />
                </svg>
                <span>
                  <b className="block font-gabarito text-[22px]">{sd.title}</b>
                  {sd.line2}
                </span>
              </button>
            ))}
            <div className="flex flex-1 basis-full flex-wrap items-center justify-between gap-3.5 py-0 pb-[18px] pt-1.5">
              <a className="cta rounded-[14px] px-[26px] py-4 text-[19px] font-bold no-underline" style={{ background: C.cta, color: N }} href={buildSignupUrl()} onClick={() => trackStartTrial('hero')}>
                Start {TRIAL_DAYS.full_pms}-day free trial
              </a>
              <span className="text-[15px]" style={{ color: '#bfd0ee' }}>
                Example numbers
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== LOOK INSIDE ===== */}
      <section id="included" className="scroll-mt-12" style={{ background: C.mist }}>
        <div className="mx-auto flex max-w-[1200px] flex-col gap-[30px] px-5" style={{ paddingTop: 'clamp(64px, 8vw, 112px)', paddingBottom: 'clamp(64px, 8vw, 112px)' }}>
          <div className="flex flex-col gap-4">
            <h2 className="m-0 font-gabarito font-extrabold leading-[1.04] tracking-[-0.015em] text-balance" style={{ fontSize: 'clamp(36px, 4.6vw, 58px)' }}>
              Look inside. Every room is included.
            </h2>
            <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2.5">
              <div role="group" aria-label="What do you run?" className="flex flex-wrap gap-1.5">
                {typeButtons.map((t) => (
                  <button key={t.label} type="button" onClick={t.pick} aria-pressed={t.on} className="min-h-11 rounded-full px-4 py-2 text-base font-bold" style={{ background: t.bg, color: t.fg }}>
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="font-semibold">{houseNote}</div>
            </div>
          </div>
          <div>
            <svg aria-hidden="true" viewBox="0 0 500 64" className="block max-h-[150px] w-full">
              <Paths list={roof} />
            </svg>
            <div className="floor-v2 grid gap-2 p-2" style={{ background: N, gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
              {ROOM_CARDS.map((card) => {
                const state = kk[card.key]
                return (
                  <button
                    key={card.key}
                    type="button"
                    className="win-v2 room-v2 flex min-h-[196px] min-w-0 flex-col justify-between gap-2.5 px-[18px] py-4 text-left text-[17px] leading-[1.35]"
                    onClick={state.pick}
                    aria-expanded={state.on}
                    aria-controls="roominfo"
                    style={{ background: state.bg, boxShadow: state.ring, color: N }}
                  >
                    <svg aria-hidden="true" viewBox="0 0 160 76" fill="none" stroke={N} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="block max-h-[84px] w-full">
                      {card.icon.map((d, i) => (
                        <path key={i} d={d} />
                      ))}
                    </svg>
                    <span>
                      <b className="block font-gabarito text-[21px] leading-[1.15]">{card.title}</b>
                      <span className="fline">{card.line}</span>
                    </span>
                  </button>
                )
              })}
            </div>
            <div id="roominfo" aria-live="polite" className="flex flex-wrap items-center gap-x-12 gap-y-7 rounded-b-[28px] bg-white" style={{ padding: 'clamp(24px, 4vw, 48px)' }}>
              <div className="flex min-w-0 flex-1 basis-[320px] flex-col gap-3.5">
                <h3 className="m-0 font-gabarito font-extrabold leading-[1.08]" style={{ fontSize: 'clamp(30px, 3.4vw, 42px)' }}>
                  {info.title}
                </h3>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[19px]">
                  {info.items.map((x) => (
                    <li key={x} className="flex gap-3">
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" className="mt-0.5 flex-none">
                        <rect x="2" y="2" width="20" height="20" rx="5" fill="#ffd566" />
                        <path d="m7 12 4 4 7-8" fill="none" stroke={N} strokeWidth="2.6" />
                      </svg>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                {info.a ? (
                  <div className="text-base" style={{ color: C.muted }}>
                    Real screens from the app, with demo data.
                  </div>
                ) : null}
              </div>
              {info.a ? (
                <div className="mx-auto flex flex-[0_1_auto] justify-center gap-[18px]">
                  <Image
                    src={info.a}
                    alt={info.altA || info.title}
                    width={270}
                    height={480}
                    className="block box-border w-[270px] max-w-[78vw] rounded-[30px]"
                    style={{ aspectRatio: '9 / 16', objectFit: 'cover', objectPosition: 'top', border: `7px solid ${N}`, background: '#0f1117' }}
                  />
                  {info.b ? (
                    <Image
                      src={info.b}
                      alt={info.altB || info.title}
                      width={270}
                      height={480}
                      className="two block box-border w-[270px] rounded-[30px]"
                      style={{ aspectRatio: '9 / 16', objectFit: 'cover', objectPosition: 'top', border: `7px solid ${N}`, background: '#0f1117' }}
                    />
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          {/* free website card */}
          <div className="flex flex-wrap items-end gap-x-12 gap-y-7 overflow-hidden rounded-[28px] text-white" style={{ background: N, padding: 'clamp(28px, 4vw, 52px) clamp(22px, 4vw, 52px) 0' }}>
            <div className="flex min-w-0 flex-1 basis-[360px] flex-col gap-3.5 self-center" style={{ paddingBottom: 'clamp(8px, 4vw, 52px)' }}>
              <h3 className="m-0 font-gabarito font-extrabold leading-[1.05] text-balance" style={{ fontSize: 'clamp(32px, 3.8vw, 48px)' }}>
                And a free website for your building
              </h3>
              <p className="m-0 text-[20px]" style={{ color: C.onNavy }}>
                Your photos, rooms and prices on one page you can share. Add your own domain and a premium theme.
              </p>
            </div>
            <div className="min-w-0 flex-1 basis-[380px] overflow-hidden rounded-t-[18px] bg-white" style={{ color: N }}>
              <div className="[overflow-wrap:anywhere] px-4 py-2.5 text-[15px] font-semibold" style={{ background: '#e3ebf6' }}>
                Your own web address
              </div>
              <div className="px-[22%] pt-5" style={{ background: C.sky }}>
                <svg aria-hidden="true" viewBox="0 0 500 200" className="block w-full">
                  <Paths list={roof} />
                  <path d="M0 64h500v136H0Z" fill="#ffffff" />
                  <path d="M40 92h70v56H40ZM140 92h70v56h-70ZM290 92h70v56h-70ZM390 92h70v56h-70Z" fill="#ffd566" />
                  <path d="M225 112h50v88h-50Z" fill="#1d4ed8" />
                </svg>
              </div>
              <div className="flex flex-col gap-2.5 p-4 text-[17px]">
                <b className="[overflow-wrap:anywhere] font-gabarito text-2xl leading-[1.2]">{sign}</b>
                <div className="flex justify-between gap-3">
                  <span>Single room</span>
                  <b>{rate1}</b>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Shared room</span>
                  <b>{rate2}</b>
                </div>
                <div className="rounded-[10px] p-[11px] text-center font-bold text-white" style={{ background: G }}>
                  Ask on WhatsApp
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING (real data) ===== */}
      <PricingV2
        p={s.p}
        yearly={s.yearly}
        roof={roof}
        setYearly={(y) => patch({ yearly: y })}
        lessProperty={lessProperty}
        moreProperty={moreProperty}
        pickProperties={pickProperties}
      />

      {/* ===== FAQ ===== */}
      <section style={{ background: C.mist }}>
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-x-16 gap-y-8 px-5" style={{ paddingTop: 'clamp(64px, 8vw, 112px)', paddingBottom: 'clamp(64px, 8vw, 112px)' }}>
          <h2 className="m-0 flex-1 basis-[300px] font-gabarito font-extrabold leading-[1.04] tracking-[-0.015em] text-balance" style={{ fontSize: 'clamp(36px, 4.6vw, 58px)' }}>
            Questions owners ask
          </h2>
          <div className="flex min-w-0 flex-[2_1_480px] flex-col gap-2.5">
            {HOME_V2_FAQS.map((faq, i) => (
              <details
                key={faq.question}
                open={i === 0}
                className="rounded-[18px] bg-white px-6 py-2"
                onToggle={(e) => {
                  if ((e.currentTarget as HTMLDetailsElement).open) trackFaqOpened()
                }}
              >
                <summary className="sum-v2 flex min-h-[56px] items-center justify-between gap-4 py-1.5 text-[20px] font-bold leading-[1.3]">
                  {faq.question}
                  <span className="plus text-[30px] font-normal leading-none" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mb-[18px] mt-1.5">
                  {i === 1 ? (
                    <>
                      Yes. You can import residents from Excel, or{' '}
                      <a href={BOOK_DEMO_CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="font-bold" style={{ color: C.accent }}>
                        book a free 15-minute call
                      </a>{' '}
                      and we will help you move.
                    </>
                  ) : (
                    faq.answer
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINALE ===== */}
      <section style={{ background: C.cta }}>
        <div className="mx-auto flex max-w-[920px] flex-col gap-[34px] px-5 pt-[clamp(56px,7vw,92px)]">
          <div className="flex flex-col gap-2.5 text-center">
            <h2 className="[overflow-wrap:anywhere] m-0 font-gabarito font-extrabold leading-none tracking-[-0.02em] text-balance" style={{ fontSize: 'clamp(42px, 6vw, 74px)' }}>
              {finale}
            </h2>
            <p className="m-0 text-[20px] font-medium">Two ways in. Try the full app free for 14 days, no card needed.</p>
          </div>
          <div>
            <svg aria-hidden="true" viewBox="0 0 500 64" className="block w-full">
              <Paths list={roof} />
            </svg>
            <div className="flex flex-col gap-[22px] bg-white px-[clamp(14px,4vw,44px)] pt-5">
              <div className="[overflow-wrap:anywhere] rounded-[10px] px-4 py-2 text-center font-gabarito text-[26px] font-bold leading-[1.25] text-white" style={{ background: N }}>
                {sign}
              </div>
              <div className="flex flex-wrap items-end justify-center gap-x-8 gap-y-5">
                <a className="cta box-border max-w-[350px] flex-1 basis-[270px] rounded-t-[22px] px-4 pt-4 text-white no-underline" style={{ background: N }} href={buildSignupUrl()} onClick={() => trackStartTrial('final_cta')}>
                  <span className="flex min-h-[264px] flex-col justify-between gap-[22px] rounded-t-[11px] px-[22px] py-6" style={{ background: '#1d4ed8' }}>
                    <span>
                      <span className="block font-gabarito text-[31px] font-extrabold leading-[1.1]">On the web</span>
                      <span className="[overflow-wrap:anywhere] mt-2 block">Create your account and add your rooms.</span>
                    </span>
                    <span className="flex items-center justify-between gap-3">
                      <span className="rounded-xl bg-white px-5 py-3 font-bold" style={{ color: N }}>
                        Start free trial
                      </span>
                      <span aria-hidden="true" className="h-5 w-5 flex-none rounded-full" style={{ background: C.cta }} />
                    </span>
                  </span>
                </a>
                <a className="cta box-border max-w-[350px] flex-1 basis-[270px] rounded-t-[22px] px-4 pt-4 text-white no-underline" style={{ background: N }} href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsappDemo('final_cta')}>
                  <span className="flex min-h-[264px] flex-col justify-between gap-[22px] rounded-t-[11px] px-[22px] py-6" style={{ background: G }}>
                    <span>
                      <span className="block font-gabarito text-[31px] font-extrabold leading-[1.1]">On WhatsApp</span>
                      <span className="[overflow-wrap:anywhere] mt-2 block">Your message is ready: &ldquo;{waText}&rdquo;</span>
                    </span>
                    <span className="flex items-center justify-between gap-3">
                      <span className="rounded-xl bg-white px-5 py-3 font-bold" style={{ color: N }}>
                        Send it
                      </span>
                      <span aria-hidden="true" className="h-5 w-5 flex-none rounded-full" style={{ background: C.cta }} />
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/** Feature "rooms" grid for the Look inside section (icons + copy ported from the mockup). */
const ROOM_CARDS: { key: RoomKey; title: string; line: string; icon: string[] }[] = [
  { key: 'rooms', title: 'Rooms and beds', line: 'See which beds are full and which are free.', icon: ['M14 70V34M14 60h54v12M68 60v-8a6 6 0 0 0-6-6H30v14M90 70V34M90 60h54v12M144 60v-8a6 6 0 0 0-6-6h-32v14'] },
  { key: 'people', title: 'Residents', line: 'From application to check-out, in one place.', icon: ['M58 72V14h44v58M94 44v2', 'M14 72c0-16 7-24 16-24s16 8 16 24M118 72V52h26v20M124 52v-8h14v8'] },
  { key: 'rent', title: 'Rent and deposits', line: 'Monthly bills, part-payments and unpaid rent.', icon: ['M20 52h120M30 52v20M130 52v20M56 52V16h34v36M64 26h18M64 35h18M104 52V38h22v14'] },
  { key: 'money', title: 'Money and salaries', line: 'Expenses, staff pay and profit for each property.', icon: ['M47 36v-4M94 72h44M94 63h44M94 54h44M100 45h32'] },
  { key: 'meters', title: 'Meters and repairs', line: 'Bills split by meter. Complaints and fixes.', icon: ['M34 38a13 13 0 0 1 26 0M47 38l7-7M36 54h22M112 14 96 44h16l-4 28 24-36h-17l5-22Z'] },
  { key: 'meals', title: 'Meals and attendance', line: 'Menus, visitors and late-return alerts.', icon: ['M80 6v14M66 32a14 12 0 0 1 28 0ZM18 56h124M34 56v16M126 56v16M48 56a12 10 0 0 1 24 0M92 56V44h16v12'] },
  { key: 'desk', title: 'Nightly stays', line: 'A front desk for short stays.', icon: ['M18 46h124v26H18ZM40 46a12 11 0 0 1 24 0M52 35v-4M112 14a13 13 0 1 0 14 17 11 11 0 0 1-14-17Z'] },
  { key: 'team', title: 'Your managers', line: 'Choose what each one can see and do.', icon: ['M22 18h116M40 18v10M80 18v10M120 18v10', 'M40 44v24h7M40 60h6M80 44v24h7M80 60h6M120 44v24h7M120 60h6'] },
]
