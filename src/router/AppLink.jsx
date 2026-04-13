import { useRouter } from './useRouter.js'

function normalizePath(p) {
  if (!p || p === '/') return '/'
  const t = p.replace(/\/+$/, '')
  return t === '' ? '/' : t
}

export function AppLink({ to, className, children, onClick, ...rest }) {
  const { navigate } = useRouter()

  function handleClick(e) {
    onClick?.(e)
    if (e.defaultPrevented) return
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return
    }
    const target = e.currentTarget.getAttribute('target')
    if (target && target !== '_self') return
    e.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}

/**
 * Comportement proche de NavLink : className peut être une fonction ({ isActive }) => string.
 * end : correspondance stricte sur le chemin normalisé.
 */
export function AppNavLink({ to, end = false, className, children, onClick, ...rest }) {
  const { path, navigate } = useRouter()
  const normalized = normalizePath(path)
  const toNorm = normalizePath(to)
  const isActive = end
    ? normalized === toNorm
    : normalized === toNorm || normalized.startsWith(`${toNorm}/`)

  const resolvedClassName =
    typeof className === 'function' ? className({ isActive }) : className

  function handleClick(e) {
    onClick?.(e)
    if (e.defaultPrevented) return
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return
    }
    e.preventDefault()
    navigate(to)
  }

  return (
    <a
      href={to}
      className={resolvedClassName}
      onClick={handleClick}
      aria-current={isActive ? 'page' : undefined}
      {...rest}
    >
      {children}
    </a>
  )
}
