/** How someone feels at a step of their journey */
const moods = [
  { name: 'Frustrated', mouth: 'M 6 14 Q 10 9 14 14' },
  { name: 'Annoyed', mouth: 'M 6 13.5 Q 10 11 14 13.5' },
  { name: 'Neutral', mouth: 'M 6 12.5 L 14 12.5' },
  { name: 'Pleased', mouth: 'M 6 12 Q 10 15 14 12' },
  { name: 'Happy', mouth: 'M 6 11.5 Q 10 17 14 11.5' },
]

/** `mood` is from 0, the worst, to 4 */
export default function MoodFace({ mood }: { mood: number }) {
  const { name, mouth } = moods[mood]
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.1" role="img" aria-label={name}>
      <circle cx="10" cy="10" r="8.5" />
      <circle cx="7" cy="8" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="13" cy="8" r="0.9" fill="currentColor" stroke="none" />
      <path d={mouth} strokeLinecap="round" />
    </svg>
  )
}
