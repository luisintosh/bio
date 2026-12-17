import { linkedinProfile, navLinks, profile } from '../data/content'
import { Picture } from './Picture'
import './SiteNav.css'

type SiteNavProps = {
  /** Marks Home as the current page. */
  home?: boolean
}

/** The site's one nav: a bar fixed to the bottom of the screen, on every page. */
export function SiteNav({ home = false }: SiteNavProps) {
  return (
    <nav className="site-nav" aria-label="Main">
      <a
        className="site-nav__home"
        href="/"
        aria-current={home ? 'page' : undefined}
        data-active={home ? '' : undefined}
      >
        <Picture src={profile.image} alt="" className="site-nav__avatar" width={32} height={32} />
        <span className="site-nav__home-label">Home</span>
      </a>
      {navLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className={link.wideOnly ? 'site-nav__wide' : undefined}
          data-section={link.href.split('#')[1]}
        >
          {link.label}
        </a>
      ))}
      <a className="site-nav__cta" href={linkedinProfile} target="_blank" rel="noreferrer">
        Message me <span aria-hidden>↗</span>
      </a>
    </nav>
  )
}
