# Birthday Website - How to Add Photos to Gallery

## Quick Setup (Easiest Method)

### Step 1: Create the Photos Folder
Create a folder structure like this:
```
birthday/
├── public/
│   └── photos/
│       ├── photo1.jpg
│       ├── photo2.jpg
│       ├── photo3.jpg
│       └── ... (add more photos)
```

### Step 2: Add Your Photos
Simply place all your photos in the `public/photos/` folder. The website will automatically detect and display them!

### Supported Formats
- `.jpg` / `.jpeg`
- `.png`
- `.gif`
- `.webp`

### Step 3: Run the Website
```bash
npm run dev
```

The gallery will automatically load all images from the `public/photos/` folder and display them in a beautiful grid!

## How It Works

The website now:
1. **Automatically detects** all image files in `public/photos/`
2. **Loads them dynamically** - no code changes needed
3. **Displays them** in a responsive grid with hover effects
4. **Shows placeholders** if no photos are found

## Tips for Best Results

### Image Quality
- Use high-quality photos (at least 1080x1080px recommended)
- Keep file sizes reasonable (2-5MB per photo)
- Use consistent aspect ratios for a uniform gallery look

### Naming Convention
You can name your photos anything:
- ❌ `photo1.jpg`, `photo2.jpg` (also works)
- ✅ `us_at_cafe.jpg`, `sunset_together.jpg` (more meaningful)
- ✅ `2024_01_birthday.jpg`, `anniversary_trip.jpg` (organized by date)

### Number of Photos
Add as many photos as you want! The grid will automatically adjust.

## Troubleshooting

### Photos not showing?
1. Check that `public/photos/` folder exists
2. Verify images are in supported formats
3. Check browser console for errors (F12 → Console tab)
4. Restart the dev server with `npm run dev`

### Images look blurry?
- Use higher resolution images (at least 1024x1024px)
- Avoid extreme aspect ratios (try to keep them square or close to square)

### Want to remove a photo?
- Simply delete it from `public/photos/` folder
- The gallery will automatically refresh

## Example Setup

```
birthday/
├── public/
│   ├── vite.svg
│   └── photos/
│       ├── IMG_0001.jpg
│       ├── IMG_0002.jpg
│       ├── beach_trip.jpg
│       ├── dinner_night.jpg
│       ├── selfie.jpg
│       └── sunset.png
```

That's it! The website will automatically display all 6 photos in the gallery. 🎉

## Advanced: Manual Photo List

If you prefer to control which photos appear, edit `src/components/BirthdayParty.tsx`:

Find this code (around line 55-60):
```tsx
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
```

Replace with your filenames:
```tsx
const defaultPhotos = [
  'us_at_cafe.jpg',
  'sunset_together.jpg',
  'beach_trip.jpg',
  'dinner_night.jpg',
]
```

Save and refresh the browser - only those photos will appear!
