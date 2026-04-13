import { BuildThemesParticles } from '../BuildThemesParticles/BuildThemesParticles.jsx'
import './ContentArticle.css'

export function ContentArticle({ sectionMeta, content, sectionId, pageId }) {
  if (!content) return null

  const isBuildApprentissage = sectionId === 'build' && pageId === 'apprentissage'

  const blocks = (
    <ul className="content-article__blocks">
      {content.blocks.map((block) => (
        <li key={block.heading} className="content-block">
          <h2 className="content-block__title">{block.heading}</h2>
          <p className="content-block__text">{block.text}</p>
        </li>
      ))}
    </ul>
  )

  return (
    <article
      className={
        isBuildApprentissage
          ? 'content-article content-article--build-apprentissage'
          : 'content-article'
      }
    >
      <header className="content-article__head">
        <h1 className="content-article__title">{content.title}</h1>
        <p className="content-article__lead">{content.lead}</p>
      </header>
      {isBuildApprentissage ? (
        <div className="content-article__themes-with-particles">
          {blocks}
          <BuildThemesParticles />
        </div>
      ) : (
        blocks
      )}
      {sectionMeta ? (
        <p className="content-article__note">
          Section <strong>{sectionMeta.label}</strong> — {sectionMeta.tagline}
        </p>
      ) : null}
    </article>
  )
}
