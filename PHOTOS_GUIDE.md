# Birthday Website - How to Add Photos to Gallery

## Adding Your Photos to the Gallery

### Step 1: Create a Photos Folder
Create a folder `public/photos` in your project:
```
birthday/
├── public/
│   └── photos/
│       ├── photo1.jpg
│       ├── photo2.jpg
│       ├── photo3.jpg
│       └── ...
```

### Step 2: Update the Gallery Component
Open `src/components/BirthdayParty.tsx` and find the gallery section (around line 220).

Replace this code:
```tsx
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
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.div
            key={i}
            className="gallery-item"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="gallery-placeholder">
              <span className="placeholder-icon">📷</span>
              <p className="placeholder-text">Photo {i + 1}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="gallery-note">Add your favorite memories here ✨</p>
    </motion.div>
  </motion.section>
)}
```

With this:
```tsx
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
        {[
          'photo1.jpg',
          'photo2.jpg',
          'photo3.jpg',
          'photo4.jpg',
          'photo5.jpg',
          'photo6.jpg',
          'photo7.jpg',
          'photo8.jpg',
          'photo9.jpg',
          'photo10.jpg',
          'photo11.jpg',
          'photo12.jpg',
          'photo13.jpg',
          'photo14.jpg',
          'photo15.jpg',
          'photo16.jpg',
        ].map((photo, i) => (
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
        ))}
      </div>
      <p className="gallery-note">Our beautiful memories together ✨</p>
    </motion.div>
  </motion.section>
)}
```

### Step 3: Add CSS for Images
Add this to `src/styles/BirthdayParty.css`:
```css
.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 12px;
}
```

### Step 4: Add Photos
1. Place your photos in `public/photos/` folder
2. Update the filenames in the array to match your photos
3. You can have as many photos as you want - just add more filenames to the array

### Alternative: Dynamic Photo Loading
If you want to automatically load all photos from the folder without editing the code, you can use a more advanced approach with file imports.

Let me know if you need help!
