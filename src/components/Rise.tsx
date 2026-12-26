import type { ComponentProps } from 'react'
import { useShown } from './useShown'

/** A section that rises in the first time it's scrolled to. See "The load-in" in index.css. */
export default function Rise({ className = '', ...props }: Omit<ComponentProps<'section'>, 'ref'>) {
  const { ref, shown } = useShown<HTMLElement>()
  return <section ref={ref} className={`rise ${className}`} data-shown={shown || undefined} {...props} />
}
