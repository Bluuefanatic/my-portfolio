import Header from './components/Header'
import Hero from './components/Hero'
import Work from './components/Work'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { profile } from './data/profile'

const App = () => (
    <>
        <a className="skipLink" href="#main">Skip to content</a>
        <Header profile={profile} />
        <main id="main">
            <Hero profile={profile} />
            <Work />
            <Experience profile={profile} />
            <Contact profile={profile} />
        </main>
        <Footer profile={profile} />
    </>
)

export default App
