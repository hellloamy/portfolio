import amaya from '../assets/images/case-study/x-redesign/phone/amaya.webp'
import book from '../assets/images/case-study/x-redesign/phone/book.webp'
import cow from '../assets/images/case-study/x-redesign/phone/cow.webp'
import james from '../assets/images/case-study/x-redesign/phone/james.webp'
import lula from '../assets/images/case-study/x-redesign/phone/lula.webp'
import maya from '../assets/images/case-study/x-redesign/phone/maya.webp'
import music from '../assets/images/case-study/x-redesign/phone/music.webp'
import news from '../assets/images/case-study/x-redesign/phone/news.webp'
import sunset from '../assets/images/case-study/x-redesign/phone/painting-sunset.webp'
import valley from '../assets/images/case-study/x-redesign/phone/painting-valley.webp'
import sports from '../assets/images/case-study/x-redesign/phone/sports.webp'
import times from '../assets/images/case-study/x-redesign/phone/times.webp'
import tom from '../assets/images/case-study/x-redesign/phone/tom.webp'
import basketball from '../assets/images/case-study/x-redesign/phone/video-basketball.webp'
import campus from '../assets/images/case-study/x-redesign/phone/video-campus.webp'
import flowers from '../assets/images/case-study/x-redesign/phone/video-flowers.webp'

/** What's on the phone in the X case study. The numbers are how far each part is scrolled. */
export type XScene = {
  page: 'forYou' | 'global' | 'news' | 'posts' | 'tags' | 'search'
  /** The side nav is open over the page */
  side?: boolean
  y?: number
  topics?: number
  paintings?: number
}

/** The finger taps `to`, a data-at, or swipes across it. Without a `to`, it swipes the middle of the page.
    Then the scene changes and holds for `hold` ms. Without either, the scene changes by itself. */
export type XStep = {
  to?: string
  swipe?: 'left' | 'right' | 'up' | 'down'
  set: Partial<XScene>
  hold: number
}

export type XPhoneFlow = {
  start: XScene
  steps: XStep[]
  /** The scene for reduced motion */
  still: XScene
  /** Says what happens, for screen readers */
  label: string
}

export type XPost = {
  name: string
  handle: string
  time: string
  avatar: string
  /** Level with the name, instead of a little lower */
  avatarOnTop?: boolean
  badge: 'gold' | 'blue'
  text: string
  photo?: { src: string; width: number; height: number }
  paintings?: string[]
  comments: number
  reposts: number
  /** You reposted it, so it's green */
  reposted?: boolean
  likes: number
}

export const topics = [
  { name: 'News', src: news },
  { name: 'Sports', src: sports },
  { name: 'Music', src: music },
]

export const videos = [campus, flowers, basketball]

export const forYouChips = ['AI in UX Design', 'Careers in UX', 'Olympic Badminton', 'Sketching', 'Tame Impala']
export const globalChips = ['Ariana Grande', 'OPEC', 'PSG', 'Taylor Swift', 'King Charles']

/** Each one's name, then what's under it */
export const forYouTags = [
  ['UX Design', '1 · Technology'],
  ['Human-Computer Interaction', '2 · Technology'],
  ['Computer Science', '3 · Technology'],
  ['Badminton', '4 · Sports'],
  ['Project Hail Mary', '5 · Entertainment'],
]
export const globalTags = [
  ['Craters', '1 · News'],
  ['Harvey Weinstein', '2 · Entertainment'],
  ['Sorsby', '3 · Sports'],
  ['Casemiro', '4 · Sports'],
  ['Amad', '5 · Sports'],
  ['Aquanet', '6 · Fashion & Beauty'],
  ['Gerry Conway', '7 · Entertainment'],
]
export const newsTags = [
  ['Craters', '1 · News'],
  ['President', '2 · News'],
  ['Russia', '3 · News'],
]
export const searches = [
  ['What artist is playing at UIUC Spring Jam?', 'Apr 25'],
  ['Did Keaton Wagler declare for the NBA draft?', 'Apr 1'],
  ['How to prepare for tornado season?', 'Mar 30'],
]

/** Global only has the first two */
export const posts: XPost[] = [
  {
    name: 'Maya Reed',
    handle: '@mayaareed',
    time: '1m',
    avatar: maya,
    avatarOnTop: true,
    badge: 'gold',
    text: 'Check out this new book I’m releasing on July 31st!',
    photo: { src: book, width: 298, height: 202 },
    comments: 23,
    reposts: 46,
    reposted: true,
    likes: 430,
  },
  {
    name: 'Amaya Li',
    handle: '@amayapaints',
    time: '15m',
    avatar: amaya,
    badge: 'blue',
    text: 'Just finished these landscape paintings! What do you think?',
    paintings: [valley, sunset],
    comments: 54,
    reposts: 37,
    likes: 129,
  },
  {
    name: 'James Sutton',
    handle: '@jamessutt12',
    time: '1h',
    avatar: james,
    badge: 'blue',
    text: 'Michael Jackson will be Burnley’s interim manager until the end of the season, club statement confirms.',
    comments: 60,
    reposts: 42,
    likes: 320,
  },
  {
    name: 'Tom Sullivan',
    handle: '@uiuctom',
    time: '2h',
    avatar: tom,
    badge: 'blue',
    text: 'There’s a cow loose on UIUC campus!',
    photo: { src: cow, width: 259, height: 274 },
    comments: 66,
    reposts: 74,
    likes: 283,
  },
]

export const newsPost: XPost = {
  name: 'The Times',
  handle: '@TheTimes',
  time: '1m',
  avatar: times,
  avatarOnTop: true,
  badge: 'gold',
  text: 'Brazil’s Senate blocks Lula’s Supreme Court nominee, first rejection in 132 years',
  photo: { src: lula, width: 298, height: 180 },
  comments: 23,
  reposts: 46,
  reposted: true,
  likes: 430,
}

/** Loaded before the phone plays, so no page opens with holes in it */
export const photos = [
  ...topics.map(({ src }) => src),
  ...videos,
  ...[...posts, newsPost].flatMap(({ avatar, photo, paintings = [] }) => [avatar, ...paintings, photo?.src ?? []].flat()),
]

/** How far each row scrolls to show its last one */
const END = { topics: 165, paintings: 227 }

/** Every Trending screen in one go, from the side nav */
export const trendingFlow: XPhoneFlow = {
  label:
    'Prototype of the new Trending page. It opens from the side nav to the For You tab. The Global tab has News, Sports and Music cards, trending tags, posts and videos. News opens its own page, and arrows open the full lists of tags and posts. Each of those has a back arrow.',
  start: { page: 'forYou', side: true },
  still: { page: 'global' },
  steps: [
    { set: {}, hold: 900 },
    { to: 'trending', set: { side: false }, hold: 1300 },
    { to: 'global', set: { page: 'global' }, hold: 1200 },
    { to: 'topics', swipe: 'left', set: { topics: END.topics }, hold: 1100 },
    { to: 'topics', swipe: 'right', set: { topics: 0 }, hold: 900 },
    { to: 'news', set: { page: 'news' }, hold: 1800 },
    { to: 'back', set: { page: 'global' }, hold: 1000 },
    { to: 'tags', set: { page: 'tags' }, hold: 1800 },
    { to: 'back', set: { page: 'global' }, hold: 1000 },
    { swipe: 'up', set: { y: 752 }, hold: 1200 },
    { to: 'paintings', swipe: 'left', set: { paintings: END.paintings }, hold: 1200 },
    { to: 'paintings', swipe: 'right', set: { paintings: 0 }, hold: 900 },
    { swipe: 'up', set: { y: 1084 }, hold: 1300 },
    { swipe: 'down', set: { y: 483 }, hold: 1100 },
    { to: 'posts', set: { page: 'posts', y: 0 }, hold: 1300 },
    { swipe: 'up', set: { y: 354 }, hold: 1300 },
    { swipe: 'up', set: { y: 661 }, hold: 1800 },
    { to: 'back', set: { page: 'global', y: 483 }, hold: 1100 },
    { to: 'menu', set: { side: true }, hold: 500 },
    { set: { page: 'forYou', y: 0 }, hold: 0 },
  ],
}

export const searchFlow: XPhoneFlow = {
  label: 'Prototype of search. Tapping search in the bottom bar opens a page with only a search bar and recent history.',
  start: { page: 'forYou' },
  still: { page: 'search' },
  steps: [
    { set: {}, hold: 1400 },
    { to: 'search', set: { page: 'search' }, hold: 3200 },
    { set: { page: 'forYou' }, hold: 400 },
  ],
}
