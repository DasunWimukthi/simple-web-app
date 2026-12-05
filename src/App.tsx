import { useState } from 'react'
import {
  CHAOS_GODS,
  EMPEROR_LORE,
  FACTIONS,
  FALL_OF_AELDARI_POST,
  TIMELINE,
  type Allegiance,
  type ChaosGod,
  type Faction,
} from './data/factions'

const FILTERS: Array<'All' | Allegiance> = ['All', 'Imperium', 'Chaos', 'Xenos']

function AquilaMark() {
  return (
    <svg width="28" height="18" viewBox="0 0 64 40" fill="none" aria-hidden="true">
      <path
        d="M32 6L26 14L6 8L14 19L4 20L16 26L10 32L28 28L32 36L36 28L54 32L48 26L60 20L50 19L58 8L38 14L32 6Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function App() {
  const [filter, setFilter] = useState<'All' | Allegiance>('All')
  const [selectedFaction, setSelectedFaction] = useState<Faction | null>(null)
  const [selectedGod, setSelectedGod] = useState<ChaosGod | null>(null)

  const visibleFactions =
    filter === 'All' ? FACTIONS : FACTIONS.filter((f) => f.allegiance === filter)

  return (
    <div>
      <header className="site-header">
        <a href="#top" className="brand">
          <AquilaMark />
          <span>IMPERIUM ARCHIVES</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="#emperor">Emperor</a>
          <a href="#factions">Factions</a>
          <a href="#chaos-gods">Chaos Gods</a>
          <a href="#lore">Lore</a>
          <a href="#timeline">Timeline</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img
            src="/images/hero-imperium.jpg"
            alt="Imperial cathedral battleship hovering above a shadowed hive world"
            className="hero-bg"
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <span className="eyebrow">M41 // Recordum Galacticus</span>
            <h1>In the Grim Darkness of the Far Future</h1>
            <p>
              Explore the warring empires, ancient xenos dynasties, and cosmic horrors of the
              Warhammer 40,000 universe.
            </p>
            <a href="#factions" className="btn-primary">
              Explore Factions
            </a>
          </div>
        </section>

        <section className="section" id="emperor">
          <div className="section-header">
            <div>
              <span className="eyebrow">{EMPEROR_LORE.eyebrow}</span>
              <h2>{EMPEROR_LORE.name}</h2>
            </div>
          </div>

          <div className="emperor-layout">
            <div className="emperor-media">
              <img
                src={EMPEROR_LORE.image}
                alt="The Emperor of Mankind enthroned upon the Golden Throne on Holy Terra"
                loading="lazy"
              />
            </div>
            <div className="emperor-body">
              <p className="emperor-titles">{EMPEROR_LORE.title}</p>
              <blockquote className="emperor-quote">{EMPEROR_LORE.quote}</blockquote>
              <p className="emperor-summary">{EMPEROR_LORE.summary}</p>
              <p className="emperor-lore">{EMPEROR_LORE.lore}</p>

              <div className="emperor-pillars">
                {EMPEROR_LORE.pillars.map((pillar) => (
                  <div key={pillar.label} className="pillar-card">
                    <h3>{pillar.label}</h3>
                    <p>{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="factions">
          <div className="section-header">
            <div>
              <span className="eyebrow">Codex Compendium</span>
              <h2>Factions of the Galaxy</h2>
            </div>
            <div className="filter-group" role="tablist" aria-label="Filter factions by allegiance">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={filter === item}
                  className={`filter-btn${filter === item ? ' active' : ''}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="factions-grid">
            {visibleFactions.map((faction) => (
              <button
                key={faction.id}
                type="button"
                className="faction-card"
                onClick={() => setSelectedFaction(faction)}
              >
                <div className="card-image-wrap">
                  <img src={faction.image} alt={faction.name} loading="lazy" />
                  <span className="badge">{faction.allegiance}</span>
                </div>
                <div className="card-body">
                  <h3>{faction.name}</h3>
                  <p className="card-motto">“{faction.motto}”</p>
                  <p className="card-summary">{faction.summary}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="section" id="chaos-gods">
          <div className="section-header">
            <div>
              <span className="eyebrow">The Immaterium // Ruinous Powers</span>
              <h2>Gods of Chaos</h2>
            </div>
          </div>

          <div className="gods-grid">
            {CHAOS_GODS.map((god) => (
              <button
                key={god.id}
                type="button"
                className="faction-card god-card"
                style={{ '--god-accent': god.accent } as React.CSSProperties}
                onClick={() => setSelectedGod(god)}
              >
                <div className="card-image-wrap">
                  <img src={god.image} alt={`${god.name} — ${god.title}`} loading="lazy" />
                  <span className="badge god-badge">Sacred {god.sacredNumber}</span>
                </div>
                <div className="card-body">
                  <h3>{god.name}</h3>
                  <p className="god-title">{god.title}</p>
                  <p className="god-domain">{god.domain}</p>
                  <p className="card-summary">{god.summary}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="section" id="lore">
          <div className="section-header">
            <div>
              <span className="eyebrow">{FALL_OF_AELDARI_POST.eyebrow}</span>
              <h2>{FALL_OF_AELDARI_POST.title}</h2>
            </div>
          </div>

          <article className="lore-post">
            <p className="lore-post-subtitle">{FALL_OF_AELDARI_POST.subtitle}</p>
            <div className="lore-post-body">
              {FALL_OF_AELDARI_POST.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="lore-survivors">
              {FALL_OF_AELDARI_POST.survivors.map((group) => (
                <div key={group.name} className="pillar-card">
                  <h3>{group.name}</h3>
                  <p>{group.detail}</p>
                </div>
              ))}
            </div>

            <blockquote className="lore-post-closing">{FALL_OF_AELDARI_POST.closing}</blockquote>
          </article>
        </section>

        <section className="section" id="timeline">
          <div className="section-header">
            <div>
              <span className="eyebrow">Chronologia</span>
              <h2>Key Eras of Humanity</h2>
            </div>
          </div>

          <div className="timeline-list">
            {TIMELINE.map((entry) => (
              <article key={entry.era} className="timeline-item">
                <span className="timeline-era">{entry.era}</span>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      {selectedFaction && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedFaction(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedFaction.image}
              alt={selectedFaction.name}
              className="modal-image"
            />
            <div className="modal-content">
              <div className="modal-top">
                <div>
                  <span className="eyebrow">{selectedFaction.allegiance}</span>
                  <h3 id="modal-title">{selectedFaction.name}</h3>
                </div>
                <button
                  type="button"
                  className="close-btn"
                  aria-label="Close faction details"
                  onClick={() => setSelectedFaction(null)}
                >
                  ×
                </button>
              </div>
              <p className="card-motto">“{selectedFaction.motto}”</p>
              <p className="modal-lore">{selectedFaction.lore}</p>
            </div>
          </div>
        </div>
      )}

      {selectedGod && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="god-modal-title"
          onClick={() => setSelectedGod(null)}
        >
          <div
            className="modal-panel god-modal"
            style={{ '--god-accent': selectedGod.accent } as React.CSSProperties}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedGod.image}
              alt={`${selectedGod.name} — ${selectedGod.title}`}
              className="modal-image"
            />
            <div className="modal-content">
              <div className="modal-top">
                <div>
                  <span className="eyebrow">
                    {selectedGod.realm} // Sacred Number {selectedGod.sacredNumber}
                  </span>
                  <h3 id="god-modal-title">
                    {selectedGod.name} — {selectedGod.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="close-btn"
                  aria-label="Close Chaos God details"
                  onClick={() => setSelectedGod(null)}
                >
                  ×
                </button>
              </div>
              <p className="god-domain">{selectedGod.domain}</p>
              <p className="modal-lore">{selectedGod.lore}</p>
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <p>IMPERIUM ARCHIVES // A Warhammer 40,000 Universe Showcase</p>
      </footer>
    </div>
  )
}
