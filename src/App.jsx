import './App.css'
import Finalcard from './components/Finalcard'
import Game from './components/Game'
import LandingPage from './components/LandingPage'
import LegalStuff from './components/LegalStuff'
import Menu from './components/Menu'
import Work from './components/Work'

function App() {

  return (
    <div>
      <LandingPage />
      <LegalStuff/>
      <Menu/>
      <Game/>
      <Work/>
      <Finalcard/>
    </div>
  )
}

export default App
