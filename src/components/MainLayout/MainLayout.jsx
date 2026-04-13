import { Footer } from '../Footer/Footer'
import { Header } from '../Header/Header'
import './MainLayout.css'

export function MainLayout({ children }) {
  return (
    <div className="shell">
      <Header />
      <main className="shell__main">{children}</main>
      <Footer />
    </div>
  )
}
