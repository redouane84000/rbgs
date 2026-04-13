import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { RouterContext } from './routerContext.js'

function readPathname() {
  return window.location.pathname || '/'
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(readPathname)

  useEffect(() => {
    const onPopState = () => setPath(readPathname())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to, { replace = false } = {}) => {
    const next = to.startsWith('/') ? to : `/${to}`
    if (replace) window.history.replaceState(null, '', next)
    else window.history.pushState(null, '', next)
    setPath(readPathname())
  }, [])

  const value = useMemo(() => ({ path, navigate }), [path, navigate])

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  )
}
