import { useState } from 'react'
import './SampleReport.css'

// Ordered to match Figma's 2-column reading order (1, 2 / 3, 4 / 5)
const SOURCES = [
  { num: 1, domain: 'investor.nvidia.com' },
  { num: 2, domain: 'sec.gov' },
  { num: 3, domain: 'reuters.com' },
  { num: 4, domain: 'bloomberg.com' },
  { num: 5, domain: 'semianalysis.com' },
]

export default function SampleReport() {
  const [activeCite, setActiveCite] = useState(null)

  const citeProps = (num) => ({
    className: `report-card__cite ${activeCite === num ? 'is-active' : ''}`.trim(),
    onPointerEnter: () => setActiveCite(num),
    onPointerLeave: () => setActiveCite(null),
  })

  return (
    <section
      id="sample-report"
      className="sample-report"
      aria-labelledby="sample-report-heading"
    >
      <div className="sample-report__inner">
        <div className="sample-report__copy">
          <p className="sample-report__label">THE REPORT</p>
          <h2 id="sample-report-heading" className="sample-report__heading">
            Every claim in the report traces back to a source.
          </h2>
          <p className="sample-report__body">
            Each sentence is numbered and linked back to the source it came from.
          </p>
        </div>

        <article className="report-card" aria-label="Example research report">
          <div className="report-card__margin" aria-hidden="true" />

          <div className="report-card__content">
            <p className="report-card__meta">
              EXAMPLE REPORT · 47s · 23 SOURCES READ
            </p>

            <h3 className="report-card__title">What is driving Nvidia’s rally</h3>

            <p className="report-card__paragraph">
              Most of Nvidia’s growth comes from data center GPUs used to train
              and run AI models, which now make up the large majority of its
              revenue.{' '}
              <span {...citeProps(1)}>[1]</span>
              <span {...citeProps(2)}>[2]</span>
            </p>

            <p className="report-card__paragraph">
              Microsoft, Alphabet, Amazon and Meta keep raising capital spending
              on AI infrastructure, and Nvidia remains the largest supplier of
              the accelerators they buy.{' '}
              <span {...citeProps(3)}>[3]</span>
              <span {...citeProps(4)}>[4]</span>
            </p>

            <p className="report-card__paragraph report-card__paragraph--muted">
              Analysts point to CUDA, Nvidia’s software platform, as the main
              reason customers find it hard to switch, while custom chips and AMD
              are the most cited risks.
            </p>

            <div className="report-card__divider" role="presentation" />

            <ul className="report-card__sources" aria-label="Report sources">
              {SOURCES.map((source) => (
                <li
                  key={source.num}
                  className={`report-card__source-item ${
                    activeCite === source.num ? 'is-active' : ''
                  }`.trim()}
                  onPointerEnter={() => setActiveCite(source.num)}
                  onPointerLeave={() => setActiveCite(null)}
                >
                  <span className="report-card__source-num">{source.num}</span>
                  <span className="report-card__source-domain">
                    {source.domain}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  )
}
