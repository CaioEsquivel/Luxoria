import { Header } from './components/Header'
import Banner from './components/Banner'
import { FeaturesBar } from './components/FeaturesBar'
import { Collections } from './components/Collections'
import { Selecao } from './components/Selecao' 
import { Footer } from './components/Footer'
import './App.css'


function App() {
  
  return (
    <>
      <Header />
      <Banner />
      <FeaturesBar />
      <Collections />
      <Selecao />
      <Footer />
    </>
  )
}

export default App
