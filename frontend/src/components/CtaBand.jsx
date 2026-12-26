import { FEATURES } from '../config/features.ts'
import ComingSoonTooltip from './ComingSoonTooltip'
import './CtaBand.css'

export default function CtaBand() {
  const canStartResearch = Boolean(FEATURES.newResearch)

  return (
    <section className="cta-band" aria-labelledby="cta-band-heading">
      <h2 id="cta-band-heading" className="cta-band__heading">
        Ready when you are.
      </h2>

      <p className="cta-band__body">
        Free and open source. Bring your own search and model keys.
      </p>

      {canStartResearch ? (
        <a href="#new-research" className="cta-band__button">
          Start Researching
        </a>
      ) : (
        <ComingSoonTooltip label="Coming soon" placement="top">
          {({ disabledProps }) => (
            <a
              href="#new-research"
              className="cta-band__button coming-soon-trigger"
              {...disabledProps}
            >
              Start Researching
            </a>
          )}
        </ComingSoonTooltip>
      )}
    </section>
  )
}
