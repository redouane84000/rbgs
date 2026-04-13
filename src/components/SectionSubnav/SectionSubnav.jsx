import { PAGE_KEYS, PAGE_LABELS, SECTION_META } from '../../data/sectionsContent'
import { AppNavLink } from '../../router/AppLink.jsx'
import './SectionSubnav.css'

export function SectionSubnav({ sectionId }) {
  const base = `/${sectionId}`
  const meta = SECTION_META[sectionId]

  if (!meta) return null

  return (
    <div className={`section-subnav ${meta.accentClass}`}>
      <div className="section-subnav__inner">
        <p className="section-subnav__eyebrow">{meta.label}</p>
        <p className="section-subnav__tagline">{meta.tagline}</p>
        <div className="section-subnav__tabs" aria-label="Parcours de la section">
          {PAGE_KEYS.map((key) => (
            <AppNavLink
              key={key}
              to={`${base}/${key}`}
              end
              className={({ isActive }) =>
                `section-subnav__tab${isActive ? ' is-active' : ''}`
              }
            >
              {PAGE_LABELS[key]}
            </AppNavLink>
          ))}
        </div>
      </div>
    </div>
  )
}
