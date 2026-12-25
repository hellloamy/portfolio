import Layout from '../components/Layout'
import Landing from '../components/Landing'
import ProjectCard, { type ProjectCardProps } from '../components/ProjectCard'
import buildChangeMotion from '../assets/images/build-change-card-motion.svg'
import veezaMotion from '../assets/images/veeza-card-motion.svg'

// Two staggered columns of mixed heights. `shape` is each tile's crop. `order` puts the
// tiles back in sequence when the columns collapse into one on small screens.
//
// Covers without an image are blank for now. To fill one in, give it an `image` and, once it has a case
// study, a `to`. The five projects that were here before are in git:
// git show 546bfeb:src/pages/Home.tsx
const columns: ProjectCardProps[][] = [
  [
    { title: 'Build Change', meta: 'Fall 2026', image: buildChangeMotion, shape: 'aspect-[8/7]', className: 'order-1' },
    { title: 'Roam', meta: 'Fall 2026', shape: 'aspect-[492/336]', className: 'order-3' },
    { title: 'FindBack', meta: 'Fall 2026', shape: 'aspect-[492/336]', className: 'order-5' },
  ],
  [
    { title: 'Veeza', meta: 'Fall 2026', image: veezaMotion, shape: 'aspect-[4/5]', className: 'order-2' },
    // Stretches so both columns finish on the same line
    { title: 'X Redesign', meta: 'Spring 2026', shape: 'aspect-square', className: 'order-4 sm:grow' },
  ],
]

export default function Home() {
  return (
    <Layout
      hero={(projects) => <Landing>{projects}</Landing>}
      contentClassName="max-w-[1800px]! px-[calc(var(--edge)*1.5)]!"
    >
      <>
        {/* Projects */}
        <div className="flex flex-col gap-8 pt-4 pb-12 sm:flex-row sm:gap-5">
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
