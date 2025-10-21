import './App.css'
import { useState } from 'react'
import DeterminationScreen from './components/DeterminationScreen'
import BirthdayParty from './components/BirthdayParty'

function App() {
  const [showParty, setShowParty] = useState(false)

  return (
    <div className="w-full h-screen overflow-hidden">
      {!showParty ? (
        <DeterminationScreen onEnter={() => setShowParty(true)} />
      ) : (
        <BirthdayParty />
      )}
    </div>
  )
}

export default App
