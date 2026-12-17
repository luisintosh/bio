import { Fragment, useLayoutEffect, useRef } from 'react'
import { profile } from '../data/content'
import { decode, shouldPlayIntro } from '../intro/cinematic'
import './Hero.css'

/**
 * The home page's first screen. The face itself is drawn by the sky behind it (see
 * Sky.tsx); this is the text around it, which fades out as the page scrolls. The still
 * poster holds the face's place until the particles have it (or for good without WebGL2).
 */
export function Hero() {
  const headlineRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (!shouldPlayIntro() || !headlineRef.current) return
    return decode([...headlineRef.current.querySelectorAll<HTMLElement>('.hero__char')], 120, 900)
  }, [])

  return (
    <section className="hero" aria-label="Introduction">
      <img
        className="hero__poster"
        src="/assets/hero/face-poster.webp"
        alt=""
        width={1100}
        height={1100}
        decoding="async"
        fetchPriority="high"
      />

      <div className="hero__copy">
        <p className="hero__greeting">// {profile.greeting}</p>
        <h1 className="hero__headline">
          <span className="sr-only">{profile.headline}</span>
          {/* One span per character so it can decode in place; words never break apart. */}
          <span ref={headlineRef} aria-hidden>
            {profile.headline.split('\n').map((line, l) => (
              <span key={l} className="hero__line">
                {line.split(' ').map((word, w) => (
                  <Fragment key={w}>
                    {w > 0 && ' '}
                    <span className={word === profile.headlineEmphasis ? 'hero__word hero__em' : 'hero__word'}>
                      {[...word].map((char, c) => (
                        <span key={c} className="hero__char">
                          {char}
                        </span>
                      ))}
                    </span>
                  </Fragment>
                ))}
              </span>
            ))}
          </span>
        </h1>
        <p className="hero__subhead">{profile.subhead}</p>
      </div>

      <p className="hero__coords">{profile.coordinates}</p>
    </section>
  )
}
