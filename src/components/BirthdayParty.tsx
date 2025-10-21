import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../styles/BirthdayParty.css'

export default function BirthdayParty() {
  const [section, setSection] = useState(0)
  const [canScroll, setCanScroll] = useState(true)
  const [photos, setPhotos] = useState<string[]>([])
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = (e: WheelEvent) => {
      if (!canScroll) return

      if (e.deltaY > 0 && section < 6) {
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

  // pick a random photo when entering the story section
  useEffect(() => {
    if (section === 1 && photos.length > 0) {
      const idx = Math.floor(Math.random() * photos.length)
      setSelectedPhoto(photos[idx])
    }
  }, [section, photos])

  // Load photos from public/photos folder
  useEffect(() => {
    const loadPhotos = async () => {
      try {
        // Try to load a manifest.json in public/photos for a reliable file list
        const manifestResp = await fetch('/photos/manifest.json')
        if (manifestResp.ok) {
          const list = await manifestResp.json()
          if (Array.isArray(list) && list.length > 0) {
            setPhotos(list)
            return
          }
        }

        // Fallback: fetch directory listing and parse HTML (works on some static servers)
        const response = await fetch('/photos/')
        if (response.ok) {
          const text = await response.text()
          // Parse HTML to extract image filenames
          const parser = new DOMParser()
          const doc = parser.parseFromString(text, 'text/html')
          const links = doc.querySelectorAll('a')
          const imageFiles: string[] = Array.from(links)
            .map((link) => link.getAttribute('href'))
            .filter(
              (href): href is string =>
                href !== null &&
                /\.(jpg|jpeg|png|gif|webp)$/i.test(href) &&
                !href.startsWith('/')
            )
          if (imageFiles.length > 0) {
            setPhotos(imageFiles)
            return
          }
        }
      } catch {
        // Fallback: use predefined photo list
        const defaultPhotos = [
          'photo1.jpg',
          'photo2.jpg',
          'photo3.jpg',
          'photo4.jpg',
          'photo5.jpg',
          'photo6.jpg',
          'photo7.jpg',
          'photo8.jpg',
        ]
        setPhotos(defaultPhotos)
      }
    }

    loadPhotos()
  }, [])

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
              {selectedPhoto ? (
                <img
                  src={`/photos/${selectedPhoto}`}
                  alt="Story photo"
                  className="story-photo"
                />
              ) : (
                <div className="gallery-placeholder">
                  <span className="placeholder-icon">📷</span>
                  <p className="placeholder-text">Your Photo Here 📸</p>
                </div>
              )}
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
                {photos.length > 0 ? (
                  Array.from({ length: 3 }).map((_, idx) => {
                    const randomIdx = Math.floor(Math.random() * photos.length)
                    const photo = photos[randomIdx]
                    return (
                      <motion.div
                        key={idx}
                        className="memory-card"
                        whileHover={{ y: -5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <img
                          src={`/photos/${photo}`}
                          alt={`Memory ${idx + 1}`}
                          className="memory-image"
                        />
                      </motion.div>
                    )
                  })
                ) : (
                  <motion.div
                    className="memory-card"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>💎 No Memories</p>
                  </motion.div>
                )}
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

        {section === 5 && (
          <motion.section
            key="section-5"
            className="party-section thank-you-section"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div className="thank-you-content" variants={itemVariants}>
              <h2>ขอบคุณที่อยู่ข้างกันนะคะ มิจัง</h2>
              <p className="thank-you-text">
                ขอบคุณที่เลือกอยู่ข้างฉันทุกวัน ขอบคุณสำหรับทุกสิ่งที่เธอทำให้
              </p>
            </motion.div>
          </motion.section>
        )}

        {section === 6 && (
          <motion.section
            key="section-6"
            className="party-section gallery-section"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div className="gallery-content" variants={itemVariants}>
              <h2>Our Memories</h2>
              <div className="gallery-grid">
                {photos.length > 0 ? (
                  photos.map((photo, i) => (
                    <motion.div
                      key={i}
                      className="gallery-item"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={`/photos/${photo}`}
                        alt={`Memory ${i + 1}`}
                        className="gallery-image"
                      />
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    className="gallery-item"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="gallery-placeholder">
                      <span className="placeholder-icon">📷</span>
                      <p className="placeholder-text">Add photos to public/photos/</p>
                    </div>
                  </motion.div>
                )}
              </div>
              <p className="gallery-note">Our beautiful memories together ✨</p>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Navigation indicator */}
      <div className="section-indicator">
        {Array.from({ length: 7 }).map((_, i) => (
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
