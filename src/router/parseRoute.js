import { PAGE_KEYS, SECTION_META } from '../data/sectionsContent'

function normalizePathname(raw) {
  if (!raw || raw === '/') return '/'
  const noTrail = raw.replace(/\/+$/, '')
  return noTrail === '' ? '/' : noTrail
}

/**
 * @returns {{ kind: 'home' } | { kind: 'redirect', to: string } | { kind: 'section', sectionId: string, pageId: string } | { kind: 'notfound' }}
 */
export function parseRoute(pathname) {
  const path = normalizePathname(pathname)

  if (path === '/') {
    return { kind: 'home' }
  }

  const segments = path.split('/').filter(Boolean)

  if (segments.length === 1) {
    const sectionId = segments[0]
    if (SECTION_META[sectionId]) {
      return { kind: 'redirect', to: `/${sectionId}/apprentissage` }
    }
    return { kind: 'notfound' }
  }

  if (segments.length === 2) {
    const [sectionId, pageId] = segments
    if (SECTION_META[sectionId] && PAGE_KEYS.includes(pageId)) {
      return { kind: 'section', sectionId, pageId }
    }
    return { kind: 'notfound' }
  }

  return { kind: 'notfound' }
}
