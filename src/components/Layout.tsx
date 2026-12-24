import type { ReactNode } from 'react'
import Nav from './Nav'
import Footer from './Footer'

export default function Layout({
  children,
  hero,
  contentClassName = '',
}: {
  children: ReactNode
  /** A full-screen opening that is given the content to lead into */
  hero?: (content: ReactNode) => ReactNode
  contentClassName?: string
}) {
  const content = (
    <div
      className={`relative mx-auto w-full max-w-[1600px] flex-1 px-8 sm:px-16 lg:px-28 xl:px-40 ${contentClassName}`}
    >
      {children}
    </div>
  )

  return (
    <div className={`flex min-h-[150vh] flex-col ${hero ? 'bg-white' : 'bg-gray-1'}`}>
      <Nav />
      {hero ? (
        hero(content)
      ) : (
        <>
          {/* Room for the nav, which floats over the page */}
          <div className="h-[130px]" />
          {content}
        </>
      )}
      <Footer />
    </div>
  )
}
