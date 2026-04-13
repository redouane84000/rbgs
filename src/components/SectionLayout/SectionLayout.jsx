import { NotFoundPage } from '../../pages/NotFoundPage'
import { SECTION_META } from '../../data/sectionsContent'
import { SectionSubnav } from '../SectionSubnav/SectionSubnav'
import './SectionLayout.css'

export function SectionLayout({ sectionId, children }) {
  const meta = SECTION_META[sectionId]

  if (!meta) {
    return <NotFoundPage />
  }

  return (
    <div className={`section-layout ${meta.accentClass}`}>
      <SectionSubnav sectionId={sectionId} />
      <div className="section-layout__body">{children}</div>
    </div>
  )
}
