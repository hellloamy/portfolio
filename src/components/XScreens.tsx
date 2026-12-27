import type { ReactNode } from 'react'
import {
  forYouChips,
  forYouTags,
  globalChips,
  globalTags,
  newsPost,
  newsTags,
  posts,
  searches,
  topics,
  videos,
  type XPost,
  type XScene,
} from '../data/xPrototype'
import arrow from '../assets/images/case-study/x-redesign/phone/arrow.svg'
import back from '../assets/images/case-study/x-redesign/phone/back.svg'
import battery from '../assets/images/case-study/x-redesign/phone/battery.svg'
import cellular from '../assets/images/case-study/x-redesign/phone/cellular.svg'
import chevron from '../assets/images/case-study/x-redesign/phone/chevron.svg'
import comment from '../assets/images/case-study/x-redesign/phone/comment.svg'
import gear from '../assets/images/case-study/x-redesign/phone/gear.svg'
import heart from '../assets/images/case-study/x-redesign/phone/heart.svg'
import menu from '../assets/images/case-study/x-redesign/phone/menu.svg'
import more from '../assets/images/case-study/x-redesign/phone/more.svg'
import navHome from '../assets/images/case-study/x-redesign/phone/nav-home.svg'
import navMessages from '../assets/images/case-study/x-redesign/phone/nav-messages.svg'
import navPerson from '../assets/images/case-study/x-redesign/phone/nav-person.svg'
import navSearch from '../assets/images/case-study/x-redesign/phone/nav-search.svg'
import navSearchOn from '../assets/images/case-study/x-redesign/phone/nav-search-on.svg'
import recent from '../assets/images/case-study/x-redesign/phone/recent.svg'
import repost from '../assets/images/case-study/x-redesign/phone/repost.svg'
import repostOn from '../assets/images/case-study/x-redesign/phone/repost-on.svg'
import searchField from '../assets/images/case-study/x-redesign/phone/search-field.svg'
import share from '../assets/images/case-study/x-redesign/phone/share.svg'
import sideBookmarks from '../assets/images/case-study/x-redesign/phone/side-bookmarks.svg'
import sideCommunities from '../assets/images/case-study/x-redesign/phone/side-communities.svg'
import sideGrok from '../assets/images/case-study/x-redesign/phone/side-grok.svg'
import sideHelp from '../assets/images/case-study/x-redesign/phone/side-help.svg'
import sidePremium from '../assets/images/case-study/x-redesign/phone/side-premium.svg'
import sideSettings from '../assets/images/case-study/x-redesign/phone/side-settings.svg'
import sideTrending from '../assets/images/case-study/x-redesign/phone/side-trending.svg'
import sideVideos from '../assets/images/case-study/x-redesign/phone/side-videos.svg'
import sort from '../assets/images/case-study/x-redesign/phone/sort.svg'
import verifiedBlue from '../assets/images/case-study/x-redesign/phone/verified-blue.svg'
import verifiedGold from '../assets/images/case-study/x-redesign/phone/verified-gold.svg'
import wifi from '../assets/images/case-study/x-redesign/phone/wifi.svg'
import xLogo from '../assets/images/case-study/x-redesign/phone/x-logo.svg'

const sideNav = [
  { name: 'Bookmarks', icon: sideBookmarks },
  { name: 'Communities', icon: sideCommunities },
  { name: 'Videos', icon: sideVideos },
  { name: 'Trending', icon: sideTrending, at: 'trending' },
  { name: 'Grok', icon: sideGrok },
]

/** A row that scrolls sideways, by `x` */
function Row({ at, x = 0, className = '', children }: { at: string; x?: number; className?: string; children: ReactNode }) {
  return (
    <div className={`xp-row ${className}`} data-at={at}>
      <div style={{ translate: `${-x}px` }}>{children}</div>
    </div>
  )
}

/** With an `at`, there's an arrow to the rest */
function Heading({ at, children }: { at?: string; children: ReactNode }) {
  return (
    <div className="xp-heading">
      {children}
      {at && <img src={arrow} alt="" data-at={at} />}
    </div>
  )
}

function List({ items }: { items: string[][] }) {
  return (
    <div className="xp-list">
      {items.map(([name, detail]) => (
        <div key={name}>
          {name}
          <span>{detail}</span>
        </div>
      ))}
    </div>
  )
}

function Chips({ names }: { names: string[] }) {
  return (
    <Row at="chips" className="xp-chips">
      {names.map((name) => (
        <span key={name}>{name}</span>
      ))}
    </Row>
  )
}

function Post({ post, x }: { post: XPost; x?: number }) {
  return (
    <div className="xp-post">
      <img src={post.avatar} alt="" data-top={post.avatarOnTop || undefined} />
      <div>
        <div className="xp-post-name">
          <b>{post.name}</b>
          <img src={post.badge === 'gold' ? verifiedGold : verifiedBlue} alt="" />
          {post.handle} · {post.time}
          <img src={more} alt="" />
        </div>
        <div className="xp-post-text">{post.text}</div>
        {post.photo && (
          <img
            className="xp-post-photo"
            src={post.photo.src}
            alt=""
            style={{ width: post.photo.width, height: post.photo.height }}
          />
        )}
        {post.paintings && (
          <Row at="paintings" x={x} className="xp-paintings">
            {post.paintings.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </Row>
        )}
        <div className="xp-post-buttons">
          <img src={comment} alt="" />
          {post.comments}
          <img src={post.reposted ? repostOn : repost} alt="" />
          <span data-green={post.reposted || undefined}>{post.reposts}</span>
          <img src={heart} alt="" />
          <span data-pink>{post.likes}</span>
          <img src={share} alt="" />
        </div>
      </div>
    </div>
  )
}

function Page({ scene }: { scene: XScene }) {
  switch (scene.page) {
    case 'forYou':
      return (
        <>
          <Chips names={forYouChips} />
          <hr />
          <Heading>Trending tags</Heading>
          <List items={forYouTags} />
        </>
      )
    case 'global':
      return (
        <>
          <Row at="topics" x={scene.topics} className="xp-topics">
            {topics.map(({ name, src }) => (
              <span key={name} data-at={name.toLowerCase()} style={{ backgroundImage: `url(${src})` }}>
                {name}
              </span>
            ))}
          </Row>
          <Chips names={globalChips} />
          <hr />
          <Heading at="tags">Trending tags</Heading>
          <List items={globalTags.slice(0, 3)} />
          <hr />
          <Heading at="posts">Trending posts</Heading>
          {posts.slice(0, 2).map((post) => (
            <Post key={post.name} post={post} x={scene.paintings} />
          ))}
          <hr />
          <Heading>Trending videos</Heading>
          <Row at="videos" className="xp-videos">
            {videos.map((src) => (
              <span key={src} style={{ backgroundImage: `url(${src})` }}>
                ···
              </span>
            ))}
          </Row>
        </>
      )
    case 'news':
      return (
        <>
          <Heading at="news-tags">Trending news tags</Heading>
          <List items={newsTags} />
          <hr />
          <Heading at="news-posts">Trending news posts</Heading>
          <Post post={newsPost} />
        </>
      )
    case 'posts':
      return (
        <>
          <Heading>Trending posts</Heading>
          {posts.map((post) => (
            <Post key={post.name} post={post} />
          ))}
        </>
      )
    case 'tags':
      return (
        <>
          <Heading>Trending tags</Heading>
          <List items={globalTags} />
        </>
      )
    case 'search':
      return (
        <>
          <div className="xp-heading xp-recent">
            <img src={recent} alt="" />
            Recent History
          </div>
          <List items={searches} />
        </>
      )
  }
}

/** The X redesign's screens from Figma, at the scene's page. XPhone.tsx puts them on a phone and plays them. */
export default function XScreens({ scene }: { scene: XScene }) {
  const { page, side } = scene
  const hasTabs = page === 'forYou' || page === 'global'
  const hasSearch = hasTabs || page === 'search'

  return (
    <>
      <div className="xp-page">
        <div className="xp-head">
          <div className="xp-title">
            {/* The pages that open from Global go back to it */}
            {hasSearch ? <img src={menu} alt="" data-at="menu" /> : <img src={back} alt="" data-at="back" />}
            {page === 'search' ? <img src={xLogo} alt="" /> : page === 'news' ? 'News' : 'Trending'}
            <img src={hasSearch ? sort : gear} alt="" />
          </div>
          {hasSearch && (
            <div className="xp-search">
              <div>
                <img src={searchField} alt="" />
                Search
              </div>
              {page === 'global' && (
                <span>
                  🌍
                  <img src={chevron} alt="" />
                </span>
              )}
            </div>
          )}
          {hasTabs && (
            <div className="xp-tabs" data-on={page}>
              <span>For You</span>
              <span data-at="global">Global</span>
            </div>
          )}
        </div>
        {/* A new page starts at its top, instead of scrolling there from the last one */}
        <div className="xp-view" key={page}>
          <div style={{ translate: `0 ${-(scene.y ?? 0)}px` }}>
            <Page scene={scene} />
          </div>
        </div>
      </div>

      <div className="xp-nav">
        <img src={navHome} alt="" />
        <img src={page === 'search' ? navSearchOn : navSearch} alt="" data-at="search" />
        <img src={navMessages} alt="" />
        <img src={navPerson} alt="" />
      </div>

      <div className="xp-side" data-open={side || undefined}>
        <div>
          <div>
            {sideNav.map(({ name, icon, at }) => (
              <div key={name} className="xp-side-row" data-at={at}>
                <img src={icon} alt="" />
                {name}
              </div>
            ))}
          </div>
          <div className="xp-side-foot">
            <div className="xp-side-row">
              <img src={sideSettings} alt="" />
              Settings
            </div>
            <div className="xp-side-row">
              <img src={sideHelp} alt="" />
              Help
            </div>
          </div>
          <div className="xp-side-premium">
            <img src={sidePremium} alt="" />
            Try Premium
          </div>
        </div>
      </div>

      <div className="xp-status">
        <div>9:41</div>
        <div>
          <img src={cellular} alt="" />
          <img src={wifi} alt="" />
          <img src={battery} alt="" />
        </div>
      </div>
    </>
  )
}
