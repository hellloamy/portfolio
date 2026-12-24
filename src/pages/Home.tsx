import Layout from '../components/Layout'
import Landing from '../components/Landing'
import ProjectCard, { type ProjectCardProps } from '../components/ProjectCard'
import thumbXRedesign from '../assets/images/thumb-x-redesign.png'
import thumbVoiceMemos from '../assets/images/thumb-voice-memos.png'
import thumbPsiEtaMu from '../assets/images/thumb-psi-eta-mu.png'
import thumbLostFound from '../assets/images/thumb-lost-found.png'
import thumbWcsImpact from '../assets/images/thumb-wcs-impact.png'

// Two staggered columns of mixed heights. `shape` is each tile's crop: the phone shots
// can go tall, while the website shots need their full width. `order` puts the tiles back
// in sequence when the columns collapse into one on small screens.
const columns: ProjectCardProps[][] = [
  [
    { title: 'X Redesign', meta: '2026 · app redesign', image: thumbXRedesign, to: '/projects/x-redesign', shape: 'aspect-[8/7]', className: 'order-1' },
    { title: 'Psi Eta Mu Website', meta: '2026 · web design', image: thumbPsiEtaMu, shape: 'aspect-[492/336]', className: 'order-3' },
    { title: 'WCS Impact Map & Wrapped', meta: '2026 · web design', image: thumbWcsImpact, shape: 'aspect-[492/336]', className: 'order-5' },
  ],
  [
    { title: 'Apple Voice Memos Redesign', meta: '2025 · app redesign', image: thumbVoiceMemos, to: '/projects/voice-memos', shape: 'aspect-[4/5]', className: 'order-2' },
    // Stretches so both columns finish on the same line
    { title: 'Lost & Found', meta: '2025 · app design', image: thumbLostFound, shape: 'aspect-square', className: 'order-4 sm:grow' },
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
