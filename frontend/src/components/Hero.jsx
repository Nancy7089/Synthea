import heroBg from '../assets/hero-bg.png'
import heroRobot from '../assets/hero-badge-icon.png'
import { FEATURES } from '../config/features.ts'
import ComingSoonTooltip from './ComingSoonTooltip'
import './Hero.css'

export default function Hero() {
  const canStartResearch = Boolean(FEATURES.newResearch)
  const canLearnMore = Boolean(FEATURES.howItWorks)

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero__stage">
        <div className="hero__content">
          <div className="hero__column">
            <h1 id="hero-heading" className="hero__headline" tabIndex={-1}>
              Say goodbye to manual research.
            </h1>

            <p className="hero__description">
              An autonomous multi-agent AI research assistant that searches the
              live web, extracts relevant information, and generates
              comprehensive research reports through collaborative AI agents and
              critical review.
            </p>

            <div className="hero__actions">
              {canStartResearch ? (
                <a href="#new-research" className="hero__btn-primary">
                  <span
                    className="hero__btn-corner hero__btn-corner--tl"
                    aria-hidden="true"
                  />
                  Start Researching
                  <span
                    className="hero__btn-corner hero__btn-corner--br"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <ComingSoonTooltip label="Coming soon" placement="bottom">
                  {({ disabledProps }) => (
                    <a
                      href="#new-research"
                      className="hero__btn-primary coming-soon-trigger"
                      {...disabledProps}
                    >
                      <span
                        className="hero__btn-corner hero__btn-corner--tl"
                        aria-hidden="true"
                      />
                      Start Researching
                      <span
                        className="hero__btn-corner hero__btn-corner--br"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </ComingSoonTooltip>
              )}

              {canLearnMore ? (
                <a href="#how-it-works" className="hero__btn-secondary">
                  Learn how it works
                </a>
              ) : (
                <ComingSoonTooltip label="Coming soon" placement="bottom">
                  {({ disabledProps }) => (
                    <a
                      href="#how-it-works"
                      className="hero__btn-secondary coming-soon-trigger"
                      {...disabledProps}
                    >
                      Learn how it works
                    </a>
                  )}
                </ComingSoonTooltip>
              )}
            </div>
          </div>
        </div>

        <div className="hero__artwork" aria-hidden="true">
          <img
            src={heroBg}
            alt=""
            className="hero__bg-image"
            width={1901}
            height={913}
            fetchPriority="high"
          />

          <div className="hero__sign">
            <span className="hero__sign-text">Synthea</span>
          </div>

          <img
            src={heroRobot}
            alt=""
            className="hero__robot"
            width={416}
            height={416}
          />
        </div>
      </div>
    </section>
  )
}
