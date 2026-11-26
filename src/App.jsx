import Navbar from './components/Navbar'
import About from './components/About'
import Categories from './components/Categories'
import Products from './components/Products'
import Hero from './components/Hero'
import Footer from './components/Footer'

function App() {
  return (
    <div id="home" className="min-h-screen bg-white">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Categories />
        <Products />
      </main>

      <Footer />
    </div>
  )
}

export default App