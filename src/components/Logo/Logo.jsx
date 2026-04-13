import './Logo.css'

import logoRBGS from '../../assets/Capture d\'écran 2026-04-13 011157.png'

/** Logo PNG : fusion avec le fond (lighten + masque) pour éviter le cadre noir. */
export function Logo({ className = '', compact = false }) {
  return (
    <div className={`logo ${compact ? 'logo--compact' : ''} ${className}`.trim()}>
      <img
        className="logo__img"
        src={logoRBGS}
        alt="RBGS — Build, Grow, Secure. Créer, développer, protéger."
        decoding="async"
      />
    </div>
  )
}
