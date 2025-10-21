import { useState } from 'react'
import { motion } from 'framer-motion'
import '../styles/DeterminationScreen.css'

interface DeterminationScreenProps {
  onEnter: () => void
}

export default function DeterminationScreen({ onEnter }: DeterminationScreenProps) {
  const [isClicking, setIsClicking] = useState(false)

  const handleClick = () => {
    setIsClicking(true)
    setTimeout(() => {
      onEnter()
    }, 600)
  }

  return (
    <div className="determination-screen">
      <motion.div
        className="determination-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.h1
          className="determination-text"
          animate={{ opacity: isClicking ? 0 : 1 }}
          transition={{ duration: 0.6 }}
        >
          วันนี้วันอะไรนะ?
        </motion.h1>
        <motion.p
          className="subtitle"
          animate={{ opacity: isClicking ? 0 : 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Click to continue...
        </motion.p>
      </motion.div>

      <button
        onClick={handleClick}
        className="invisible-button"
        aria-label="Click to enter"
      />
    </div>
  )
}
