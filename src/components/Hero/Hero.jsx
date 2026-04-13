import { AppLink } from '../../router/AppLink.jsx'
import { Logo } from '../Logo/Logo'
import { RbgsKernelAnimation } from '../RbgsKernelAnimation/RbgsKernelAnimation'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__logo-slot">
          <div className="hero__kernel-abs" aria-hidden="true">
            <RbgsKernelAnimation />
          </div>
          <Logo />
        </div>
        <div className="hero__kickers">
          <p className="hero__kicker">Plateforme d&apos;apprentissage gratuite</p>
          <p className="hero__kicker-line2">
            Une nouvelle ère d&apos;apprentissage s&apos;élève — réinventons l&apos;éducation ensemble
          </p>
        </div>
        <h1 id="hero-title" className="hero__title">
          Construire, sécuriser,{' '}
          <span className="hero__title-accent">faire croître</span>
        </h1>
        <p className="hero__lead">
          RBGS structure votre progression : du développement web à la cybersécurité et au marketing digital,
          avec un parcours clair — apprentissage, mise en pratique, lancement.
        </p>
        <div className="hero__actions">
          <AppLink className="btn btn--primary" to="/build">
            Découvrir BUILD
          </AppLink>
          <AppLink className="btn btn--ghost" to="/secure">
            Découvrir SECURE
          </AppLink>
          <AppLink className="btn btn--ghost" to="/grow">
            Découvrir GROW
          </AppLink>
        </div>
      </div>
    </section>
  )
}
