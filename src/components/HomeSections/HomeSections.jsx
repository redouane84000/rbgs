import { SECTION_ORDER, SECTION_META } from '../../data/sectionsContent'
import { AppLink } from '../../router/AppLink.jsx'
import './HomeSections.css'

export function HomeSections() {
  return (
    <section className="home-sections" aria-labelledby="home-sections-title">
      <div className="home-sections__inner">
        <h2 id="home-sections-title" className="home-sections__title">
          Les trois piliers RBGS
        </h2>
        <p className="home-sections__intro">
          Ordre pédagogique : <strong>BUILD</strong> → <strong>SECURE</strong> → <strong>GROW</strong>. Chaque pilier comporte trois étapes — apprentissage, mise en pratique, lancement.
        </p>
        <ul className="home-sections__grid">
          {SECTION_ORDER.map((id) => {
            const meta = SECTION_META[id]
            return (
              <li key={id} className={`home-card ${meta.accentClass}`}>
                <p className="home-card__label">{meta.label}</p>
                <h3 className="home-card__heading">{meta.tagline}</h3>
                <p className="home-card__text">{meta.homeDescription}</p>
                <AppLink className="home-card__cta" to={`/${id}`}>
                  Entrer dans {meta.label}
                </AppLink>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
