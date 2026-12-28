import Layout from '../components/Layout'
import Landing from '../components/Landing'
import { useShown } from '../components/useShown'
import ProjectCard, { type ProjectCardProps } from '../components/ProjectCard'
import buildChangeMotion from '../assets/images/build-change-card-motion.svg'
import findbackMotion from '../assets/images/findback-card-motion.svg'
import veezaMotion from '../assets/images/veeza-card-motion.svg'
import xMotion from '../assets/images/x-card-motion.svg'

// Two staggered columns, each with one 8:7 and one 4:5 cover so they finish on the same line.
// Artwork is 1680x1470 for 8:7 and 1680x2100 for 4:5. `shape` is each tile's crop. `order`
// puts the tiles back in sequence when the columns collapse into one on small screens.
//
// A cover without an `image` is blank. Give a project a `to` once it has a case study, which
// also drops its "coming soon".
// The five projects that were here before are in git:
// git show 546bfeb:src/pages/Home.tsx
const columns: ProjectCardProps[][] = [
  [
    { title: 'Build Change', meta: 'Fall 2026', device: 'desktop', kind: '0 → 1', image: buildChangeMotion, to: '/projects/build-change', shape: 'aspect-[8/7]', className: 'order-1' },
    { title: 'X Redesign', meta: 'Spring 2026', device: 'mobile', kind: 'redesign', image: xMotion, to: '/projects/x-redesign', shape: 'aspect-[4/5]', className: 'order-3' },
  ],
  [
    { title: 'Veeza', meta: 'Fall 2026', device: 'mobile', kind: '0 → 1', image: veezaMotion, to: '/projects/veeza', shape: 'aspect-[4/5]', className: 'order-2' },
    { title: 'findback.', meta: 'Fall 2026', device: 'mobile', kind: 'design challenge', image: findbackMotion, to: '/projects/findback', shape: 'aspect-[8/7]', className: 'order-4' },
  ],
]

export default function Home() {
  // The covers all rise in together the first time any are scrolled to; see .project-grid in index.css
  const { ref: grid, shown } = useShown<HTMLDivElement>()

  return (
    <Layout
      hero={(projects) => <Landing>{projects}</Landing>}
      contentClassName="max-w-[1800px]! px-[calc(var(--edge)*1.5)]!"
    >
      <>
        {/* Projects */}
        <div
          ref={grid}
          data-shown={shown || undefined}
          className="project-grid flex flex-col gap-8 pt-4 pb-12 sm:flex-row sm:gap-5"
        >
          {columns.map((column, i) => (
            <div key={i} data-column className="contents sm:flex sm:min-w-0 sm:flex-1 sm:flex-col sm:gap-8">
              {column.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          ))}
        </div>
      </>
    </Layout>
  )
}
