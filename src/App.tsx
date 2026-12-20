import { Capabilities } from './components/Capabilities'
import { Contact, SiteFooter } from './components/Contact'
import { Hero } from './components/Hero'
import { Mission } from './components/Mission'
import { SiteHeader } from './components/SiteHeader'
import { Systems } from './components/Systems'

function App() {
  return (
    <div className="min-h-svh bg-night text-platinum">
      <SiteHeader />
      <main id="main">
        <Hero />
        <div className="section-rule" />
        <Mission />
        <Systems />
        <Capabilities />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
