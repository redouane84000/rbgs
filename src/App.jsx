import { useLayoutEffect } from 'react'
import { MainLayout } from './components/MainLayout/MainLayout'
import { SectionLayout } from './components/SectionLayout/SectionLayout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SectionTrackPage } from './pages/SectionTrackPage'
import { parseRoute } from './router/parseRoute.js'
import { useRouter } from './router/useRouter.js'

export default function App() {
  const { path, navigate } = useRouter()
  const route = parseRoute(path)

  useLayoutEffect(() => {
    const parsed = parseRoute(path)
    if (parsed.kind === 'redirect') {
      navigate(parsed.to, { replace: true })
    }
  }, [path, navigate])

  if (route.kind === 'redirect') {
    return null
  }

  return (
    <MainLayout>
      {route.kind === 'home' ? <HomePage /> : null}
      {route.kind === 'section' ? (
        <SectionLayout sectionId={route.sectionId}>
          <SectionTrackPage sectionId={route.sectionId} pageId={route.pageId} />
        </SectionLayout>
      ) : null}
      {route.kind === 'notfound' ? <NotFoundPage /> : null}
    </MainLayout>
  )
}
