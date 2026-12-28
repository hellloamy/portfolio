import type { PhoneFlow } from '../components/PhoneDemo'

export type FindbackScreen = 'home' | 'listing' | 'report' | 'matches'

export type FindbackScene = {
  /** The intro screen covers everything */
  intro?: boolean
  /** The screens that are open, the last one on top */
  open: FindbackScreen[]
  /** How far the top screen is scrolled */
  y?: number
  filter?: boolean
  /** How many of the report's fields are filled in, from the top */
  filled?: number
  /** The report's category dropdown is open */
  choosing?: boolean
  /** How many pickup options are chosen, from the left */
  picked?: number
  /** Verify ownership is open */
  verify?: boolean
  /** Its detail is written */
  detail?: boolean
  /** The detail is sent, so the match waits for the finder */
  sent?: boolean
}

/** Scrolls to the end of each screen */
const LISTING_END = 95
/** Leaves room for the open category dropdown */
const REPORT_CATEGORY = 80
const REPORT_MIDDLE = 440
const REPORT_END = 638

export const findFlow: PhoneFlow<FindbackScene> = {
  label:
    'Prototype of looking for an item. It starts on the intro screen, with an illustration of hands passing a box of lost things. Get started leads to the found items. The filters open over them, with categories and a calendar, then close. A water bottle opens to its listing, which scrolls to where it was found and how to pick it up.',
  start: { intro: true, open: ['home'] },
  still: { open: ['home'] },
  steps: [
    { set: {}, hold: 2200 },
    { to: 'start', set: { intro: false }, hold: 1400 },
    { to: 'filter', set: { filter: true }, hold: 2000 },
    { to: 'filter', set: { filter: false }, hold: 1000 },
    { to: 'bottle', set: { open: ['home', 'listing'] }, hold: 1700 },
    { swipe: 'up', set: { y: LISTING_END }, hold: 1900 },
    { swipe: 'down', set: { y: 0 }, hold: 900 },
    { to: 'back', set: { open: ['home'] }, hold: 1100 },
    { set: { intro: true }, hold: 400 },
  ],
}

/** The holds after a tap on a field leave time for its text to be typed */
export const postFlow: PhoneFlow<FindbackScene> = {
  label:
    'Prototype of posting a found item. The plus button opens a form, which is filled in with a name, a category from a dropdown, a description and an address. Two pickup options turn yellow as they’re chosen, then it’s posted.',
  start: { open: ['home'] },
  still: { open: ['report'], filled: 2 },
  steps: [
    { set: {}, hold: 900 },
    { to: 'plus', set: { open: ['home', 'report'] }, hold: 1400 },
    { to: 'name', set: { filled: 1 }, hold: 1200 },
    { to: 'category', set: { choosing: true, y: REPORT_CATEGORY }, hold: 1500 },
    { to: 'waterBottles', set: { filled: 2 }, hold: 650 },
    { set: { choosing: false }, hold: 700 },
    { swipe: 'up', set: { y: REPORT_MIDDLE }, hold: 1100 },
    { to: 'description', set: { filled: 3 }, hold: 3200 },
    { to: 'address', set: { filled: 4 }, hold: 1500 },
    { swipe: 'up', set: { y: REPORT_END }, hold: 1100 },
    { to: 'door', set: { picked: 1 }, hold: 700 },
    { to: 'meetup', set: { picked: 2 }, hold: 1000 },
    { to: 'post', set: { open: ['home'] }, hold: 1200 },
    { set: { filled: 0, picked: 0, y: 0 }, hold: 300 },
  ],
}

export const matchFlow: PhoneFlow<FindbackScene> = {
  label:
    'Prototype of a potential match for a lost water bottle, with why it matched. Accepting it opens Verify ownership, where a detail only the owner would know is written and submitted. The match then waits for the finder to confirm.',
  start: { open: ['matches'] },
  still: { open: ['matches'], verify: true },
  steps: [
    { set: {}, hold: 2200 },
    { to: 'accept', set: { verify: true }, hold: 2200 },
    { to: 'detail', set: { detail: true }, hold: 1900 },
    { to: 'submit', set: { verify: false, sent: true }, hold: 2600 },
    { set: { detail: false, sent: false }, hold: 600 },
  ],
}
