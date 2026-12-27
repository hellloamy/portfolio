import { useEffect, useRef, useState } from 'react'
import MorphingFlowChart from './MorphingFlowChart'
import type { FlowData } from '../data/architectureFlows'

/** How long the change takes, and how long the original shows before the first one, in ms */
const DURATION = 1100
const WAIT = 1200

/** A map of the app that changes from the original to the redesign: by itself the first time it's
    scrolled to, then with the buttons. Styled by .x-flow in index.css. */
export default function XFlow({
  label,
  before,
  after,
  title,
  children,
}: {
  label: string
  before: FlowData
  after: FlowData
  title: string
  children: string
}) {
  const chart = useRef<HTMLDivElement>(null)
  const [redesigned, setRedesigned] = useState(false)
  const [progress, setProgress] = useState(0)
  const progressRef = useRef(0)
  /** Once it has played, or been picked by hand, it's left alone */
  const touched = useRef(false)

  // Where it doesn't all fit, it opens on the end with the branches, which is what changes
  useEffect(() => {
    chart.current!.scrollLeft = chart.current!.scrollWidth
  }, [])

  useEffect(() => {
    let timer = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer)
        if (!entry.isIntersecting || touched.current) return
        timer = window.setTimeout(() => {
          if (touched.current) return
          touched.current = true
          setRedesigned(true)
        }, WAIT)
      },
      { threshold: 0.7 },
    )
    observer.observe(chart.current!)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const from = progressRef.current
    const to = redesigned ? 1 : 0
    if (from === to) return
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : DURATION * Math.abs(to - from)
    let start: number | undefined
    let frame = requestAnimationFrame(function step(now) {
      start ??= now
      const done = duration ? Math.min((now - start) / duration, 1) : 1
      progressRef.current = from + (to - from) * done
      setProgress(progressRef.current)
      if (done < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [redesigned])

  const pick = (value: boolean) => {
    touched.current = true
    setRedesigned(value)
  }

  return (
    <section className="case-feature x-flow">
      <div className="x-flow-head">
        <p className="case-label">{label}</p>
        <div className="x-toggle" role="group" aria-label={`Version of the ${label} map`}>
          <button type="button" aria-pressed={!redesigned} onClick={() => pick(false)}>
            original
          </button>
          <button type="button" aria-pressed={redesigned} onClick={() => pick(true)}>
            redesign
          </button>
        </div>
      </div>
      {/* Scrolls sideways on phones, and takes focus so the arrow keys can too */}
      <div ref={chart} className="x-flow-chart" tabIndex={0} role="group" aria-label={`Map of the ${label}`}>
        <MorphingFlowChart before={before} after={after} progress={progress} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </section>
  )
}
