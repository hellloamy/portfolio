// The photos and queues in Build Change's animated screens
import brickIcon from '../assets/images/case-study/build-change/material-brick.svg'
import rebarIcon from '../assets/images/case-study/build-change/material-rebar.svg'
import brickPhoto from '../assets/images/case-study/build-change/photo-brick.webp'
import brickPathPhoto from '../assets/images/case-study/build-change/photo-brick-path.webp'
import rebarPhoto from '../assets/images/case-study/build-change/photo-rebar.webp'
import rebarConcretePhoto from '../assets/images/case-study/build-change/photo-rebar-concrete.webp'

export type Material = 'Brick Wall' | 'Rebar'
/** Someone who posts photos, with the colors of their smiley face */
export type Person = { name: string; color: string; ink: string }
export type Photo = { id: string; src: string; material: Material; person: Person; date: Date; confidence: number }

export const materialIcons: Record<Material, string> = { 'Brick Wall': brickIcon, Rebar: rebarIcon }

export const brick = { src: brickPhoto, material: 'Brick Wall' } as const
export const brickPath = { src: brickPathPhoto, material: 'Brick Wall' } as const
export const rebar = { src: rebarPhoto, material: 'Rebar' } as const
export const rebarConcrete = { src: rebarConcretePhoto, material: 'Rebar' } as const

/** The moment the screens show, going by the dates in Figma */
export const NOW = new Date(2026, 9, 4, 13, 17)
export const MINUTE = 60_000
const CONFIDENCES = [91, 78, 84, 66, 88, 73]

/** In the colors from the page's cover */
const yellow = { name: 'User302', color: '#ffe978', ink: '#4f2d00' }
const blue = { name: 'User118', color: '#a9cfff', ink: '#0b2e5c' }
const pink = { name: 'User247', color: '#ffb4cf', ink: '#5c0b2e' }
const green = { name: 'User085', color: '#a5e5b5', ink: '#0b4a22' }
const purple = { name: 'User431', color: '#cdbbff', ink: '#2e1a66' }
const orange = { name: 'User196', color: '#ffc294', ink: '#5c2a00' }

/** Whoever is logged in, whose face is in the sidebar */
export const you = yellow

/** Shuffled by hand, so no photo or person is next to itself, or above itself in a grid of five */
const feed: [{ src: string; material: Material }, Person][] = [
  [brick, yellow],
  [rebarConcrete, orange],
  [brickPath, green],
  [brick, purple],
  [rebar, pink],
  [rebarConcrete, orange],
  [brickPath, purple],
  [rebar, yellow],
  [rebarConcrete, blue],
  [brick, green],
  [rebar, purple],
  [rebarConcrete, yellow],
  [brickPath, pink],
  [rebar, green],
  [rebarConcrete, yellow],
  [brick, pink],
  [rebar, green],
  [rebarConcrete, yellow],
  [brickPath, blue],
  [brick, orange],
  [rebar, green],
  [brickPath, pink],
  [brick, orange],
  [rebarConcrete, purple],
  [rebar, yellow],
  [brickPath, orange],
  [brick, purple],
  [rebarConcrete, pink],
  [rebar, blue],
  [brickPath, purple],
]

/** `length` photos from the feed, beginning at `start`, each `gap` minutes older than the last */
export function makePhotos(name: string, start: number, newest: Date, gap: number, length: number): Photo[] {
  return Array.from({ length }, (_, i) => {
    const [photo, person] = feed[(start + i) % feed.length]
    return {
      ...photo,
      person,
      id: `${name}-${i}`,
      date: new Date(newest.getTime() - i * gap * MINUTE),
      confidence: CONFIDENCES[i % CONFIDENCES.length],
    }
  })
}

export const queues = [
  { name: 'In queue', color: '#d9870c', event: 'Entered queue', format: 'PNG' },
  { name: 'Processing', color: '#3d80cd', event: 'Started running', format: 'JPEG' },
  { name: 'Done', color: '#0a5e2e', event: 'Finished running', format: 'JPG' },
]
export type Queue = (typeof queues)[number] & { photos: Photo[] }
