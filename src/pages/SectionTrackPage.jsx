import { ContentArticle } from '../components/ContentArticle/ContentArticle'
import { getSectionContent, PAGE_KEYS, SECTION_META } from '../data/sectionsContent'
import { AppLink } from '../router/AppLink.jsx'
import './SectionTrackPage.css'

export function SectionTrackPage({ sectionId, pageId }) {
  const meta = SECTION_META[sectionId]
  const validPage = PAGE_KEYS.includes(pageId)
  const content = getSectionContent(sectionId, pageId)

  if (!meta || !validPage || !content) {
    return (
      <div className="track-fallback">
        <h1 className="track-fallback__title">Page introuvable</h1>
        <p className="track-fallback__text">
          Ce parcours n’existe pas ou l’URL est incorrecte.
        </p>
        <AppLink className="btn btn--primary" to="/">
          Retour à l’accueil
        </AppLink>
      </div>
    )
  }

  return (
    <ContentArticle sectionMeta={meta} content={content} sectionId={sectionId} pageId={pageId} />
  )
}
