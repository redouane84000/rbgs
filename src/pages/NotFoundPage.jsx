import { AppLink } from '../router/AppLink.jsx'
import './NotFoundPage.css'

export function NotFoundPage() {
  return (
    <div className="not-found">
      <h1 className="not-found__title">404</h1>
      <p className="not-found__text">Cette adresse ne correspond à aucune page du site RBGS.</p>
      <AppLink className="btn btn--primary" to="/">
        Retour à l’accueil
      </AppLink>
    </div>
  )
}
