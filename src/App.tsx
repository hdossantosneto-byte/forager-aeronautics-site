import { Contact, SiteFooter } from './components/Contact'
import { Hero } from './components/Hero'
import { IntegratedStack } from './components/IntegratedStack'
import { Mission } from './components/Mission'
import { OperationalArchitecture } from './components/OperationalArchitecture'
import { SiteHeader } from './components/SiteHeader'

function App() {
  return (
    <div className="min-h-svh bg-obsidian text-platinum">
      <SiteHeader />
      <main id="main">
        <Hero />
        <Mission />
        <IntegratedStack />
        <OperationalArchitecture />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
