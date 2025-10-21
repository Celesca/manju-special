import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../styles/BirthdayParty.css'

export default function BirthdayParty() {
  const [section, setSection] = useState(0)
  const [canScroll, setCanScroll] = useState(true)

  useEffect(() => {
    const handleScroll = (e: WheelEvent) => {
      if (!canScroll) return

      if (e.deltaY > 0 && section < 4) {
        setCanScroll(false)
        setTimeout(() => {
          setSection((prev) => prev + 1)
          setCanScroll(true)
        }, 600)
      } else if (e.deltaY < 0 && section > 0) {
        setCanScroll(false)
        setTimeout(() => {
          setSection((prev) => prev - 1)
          setCanScroll(true)
        }, 600)
      }
    }

    window.addEventListener('wheel', handleScroll, { passive: true })
    return () => window.removeEventListener('wheel', handleScroll)
  }, [section, canScroll])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.5 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  }

  return (
    <div className="birthday-container">
      <AnimatePresence mode="wait">
        {section === 0 && (
          <motion.section
            key="section-0"
            className="party-section hero-section"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div className="hero-content" variants={itemVariants}>
              <h1 className="main-title">Happy Birthday!</h1>
              <p className="main-subtitle">ให้เธอนะ 💕</p>
            </motion.div>
            <motion.div className="scroll-hint" variants={itemVariants}>
              <p>Scroll down</p>
            </motion.div>
          </motion.section>
        )}

        {section === 1 && (
          <motion.section
            key="section-1"
            className="party-section story-section"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div className="story-content" variants={itemVariants}>
              <h2>วันนี้เป็นวันพิเศษ</h2>
              <p className="story-text">
                วันแห่งการเฉลิมฉลองสำหรับคนที่ทำให้ชีวิตของฉันดีขึ้น
              </p>
            </motion.div>
            <motion.div className="illustration-space" variants={itemVariants}>
              <p className="placeholder">Your Photo Here 📸</p>
            </motion.div>
          </motion.section>
        )}

        {section === 2 && (
          <motion.section
            key="section-2"
            className="party-section memories-section"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div className="memories-content" variants={itemVariants}>
              <h2>ความทรงจำที่สวยงาม</h2>
              <div className="memories-grid">
                <motion.div
                  className="memory-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>💎 Moment 1</p>
                </motion.div>
                <motion.div
                  className="memory-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>💎 Moment 2</p>
                </motion.div>
                <motion.div
                  className="memory-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>� Moment 3</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.section>
        )}

        {section === 3 && (
          <motion.section
            key="section-3"
            className="party-section wishes-section"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div className="wishes-content" variants={itemVariants}>
              <h2>ความปรารถนาสำหรับเธอ</h2>
              <div className="wishes-list">
                <motion.p variants={itemVariants}>
                  ✨ ให้ทุกวันเต็มไปด้วยความสุข
                </motion.p>
                <motion.p variants={itemVariants}>
                  ✨ ให้มีสุขภาพที่ดีและจิตใจที่งาม
                </motion.p>
                <motion.p variants={itemVariants}>
                  ✨ ให้บรรลุความฝันทั้งหมด
                </motion.p>
                <motion.p variants={itemVariants}>
                  ✨ ให้ฉันได้อยู่ข้างเธอตลอดไป
                </motion.p>
              </div>
            </motion.div>
          </motion.section>
        )}

        {section === 4 && (
          <motion.section
            key="section-4"
            className="party-section closing-section"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div className="closing-content" variants={itemVariants}>
              <h2>เพราะเธออยู่ที่นี่</h2>
              <p className="closing-text">ทุกวันก็ดูพิเศษ</p>
              <motion.div
                className="heart-decoration"
                variants={itemVariants}
              >
                💗
              </motion.div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Navigation indicator */}
      <div className="section-indicator">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className={`dot ${i === section ? 'active' : ''}`}
            animate={{ scale: i === section ? 1.2 : 1 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSection(i)}
          />
        ))}
      </div>
    </div>
  )
}
