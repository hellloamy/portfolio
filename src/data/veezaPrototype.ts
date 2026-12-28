import type { PhoneFlow } from '../components/PhoneDemo'
import home from '../assets/images/case-study/veeza/phone/home.webp'
import newTrip1 from '../assets/images/case-study/veeza/phone/new-1.webp'
import newTrip2 from '../assets/images/case-study/veeza/phone/new-2.webp'
import newTrip3 from '../assets/images/case-study/veeza/phone/new-3.webp'
import newTrip4 from '../assets/images/case-study/veeza/phone/new-4.webp'
import plan from '../assets/images/case-study/veeza/phone/plan.webp'
import step from '../assets/images/case-study/veeza/phone/step.webp'

/** The Checklists screens from Figma, exported at 2x. Later ones open over earlier ones.
    `spots` are what the finger can tap, by their middle in the 402px wide frame. */
export const screens = {
  home: { src: home, spots: { japan: [201, 258], new: [294, 731] } },
  country: { src: newTrip1, spots: { argentina: [201, 694] } },
  purpose: { src: newTrip2, spots: { purposeNext: [201, 736] } },
  passport: { src: newTrip3, spots: { passportNext: [201, 730] } },
  dates: { src: newTrip4, spots: { build: [201, 730] } },
  plan: { src: plan, spots: { back: [42, 164], embassy: [201, 489] } },
  step: { src: step, spots: { calendar: [339, 536], booked: [201, 730] } },
} satisfies Record<string, { src: string; spots: Record<string, number[]> }>

export type VeezaScreen = keyof typeof screens

export type VeezaScene = {
  /** The screens that are open, the last one on top */
  open: VeezaScreen[]
  /** How far the plan is scrolled */
  y?: number
  /** The embassy appointment is booked, which turns its date light */
  booked?: boolean
  /** Where the plan's last step flies to, when it isn't Japan like in the picture */
  flyTo?: string
  /** Add to calendar is on */
  calendar?: boolean
}

/** Shows the plan's last step above the bottom bar */
const PLAN_END = 57

export const planFlow: PhoneFlow<VeezaScene> = {
  label: 'Prototype of the Checklists tab, with three trips. The first one opens to its plan, which scrolls to the flight.',
  // Home says this trip's next step is the one after the embassy
  start: { open: ['home'], booked: true },
  still: { open: ['home'], booked: true },
  steps: [
    { set: {}, hold: 1400 },
    { to: 'japan', set: { open: ['home', 'plan'] }, hold: 1800 },
    { swipe: 'up', set: { y: PLAN_END }, hold: 1600 },
    { swipe: 'down', set: { y: 0 }, hold: 1100 },
    { to: 'back', set: { open: ['home'] }, hold: 900 },
  ],
}

export const newTripFlow: PhoneFlow<VeezaScene> = {
  label:
    'Prototype of starting a new checklist: picking a country, the reason for the trip, a passport and a departure date, then seeing the plan.',
  start: { open: ['home'], flyTo: 'Argentina' },
  still: { open: ['dates'], flyTo: 'Argentina' },
  steps: [
    { set: {}, hold: 1000 },
    { to: 'new', set: { open: ['home', 'country'] }, hold: 1600 },
    { to: 'argentina', set: { open: ['home', 'country', 'purpose'] }, hold: 1600 },
    { to: 'purposeNext', set: { open: ['home', 'country', 'purpose', 'passport'] }, hold: 1700 },
    { to: 'passportNext', set: { open: ['home', 'country', 'purpose', 'passport', 'dates'] }, hold: 1700 },
    { to: 'build', set: { open: ['home', 'country', 'purpose', 'passport', 'dates', 'plan'] }, hold: 1200 },
    // The questions close behind the plan, so Back goes home
    { set: { open: ['home', 'plan'] }, hold: 1200 },
    { to: 'back', set: { open: ['home'] }, hold: 900 },
  ],
}

export const stepFlow: PhoneFlow<VeezaScene> = {
  label:
    'Prototype of the step Book embassy appointment. It opens from the plan, with why it has that date, a reminder and a calendar switch, which turns on. Tapping I booked it goes back to the plan, where its date is now light instead of dark.',
  start: { open: ['plan'] },
  still: { open: ['step'] },
  steps: [
    { set: {}, hold: 1200 },
    { to: 'embassy', set: { open: ['plan', 'step'] }, hold: 2400 },
    { to: 'calendar', set: { calendar: true }, hold: 1100 },
    { to: 'booked', set: { open: ['plan'], booked: true }, hold: 2400 },
    { set: { booked: false, calendar: false }, hold: 600 },
  ],
}
