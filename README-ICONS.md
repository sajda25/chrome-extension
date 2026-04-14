# Creating Extension Icons

The extension requires icon files in PNG format. Here are several methods to create them:

## 🎨 Method 1: Online Icon Generator (Easiest)

### Using Favicon.io
1. Go to https://favicon.io/favicon-generator/
2. Configure your icon:
   - Text: "PT" or "⏱️"
   - Background: `#667eea` (our brand color)
   - Font: Roboto Bold
   - Font Color: White (`#ffffff`)
   - Font Size: 50
3. Click "Download"
4. Extract the ZIP file
5. Copy these files to `extension/icons/`:
   - `favicon-16x16.png` → rename to `icon16.png`
   - `favicon-32x32.png` → create 48x48 version → `icon48.png`
   - `android-chrome-192x192.png` → resize to 128x128 → `icon128.png`

### Using Real Favicon Generator
1. Go to https://realfavicongenerator.net/
2. Upload a base image or use text
3. Generate all sizes
4. Download and rename as needed

## 🖼️ Method 2: Using the SVG Template

Below is an SVG template you can use:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="24" fill="url(#grad)"/>
  <text x="64" y="90" font-family="Arial, sans-serif" font-size="72" font-weight="bold" fill="white" text-anchor="middle">⏱️</text>
</svg>
```

**Steps:**
1. Copy the SVG code above
2. Save as `icon.svg` in `extension/icons/`
3. Convert to PNG using one of these methods:
   - **Online**: https://cloudconvert.com/svg-to-png
   - **Inkscape**: File → Export PNG Image
   - **ImageMagick**: `convert icon.svg -resize 128x128 icon128.png`

## 🖌️ Method 3: Using Photoshop/GIMP

### In Photoshop:
1. Create new document: 128x128 pixels, 72 DPI
2. Create gradient background (#667eea to #764ba2)
3. Add rounded corners (24px radius)
4. Add text/emoji: ⏱️ or "PT"
5. Export as PNG
6. Create 16x16 and 48x48 versions (Image → Image Size)

### In GIMP (Free):
1. File → New → 128x128 pixels
2. Filters → Render → Gradient
3. Colors: #667eea to #764ba2
4. Add text layer with "⏱️" or "PT"
5. Filters → Decor → Round Corners
6. File → Export As → PNG
7. Scale for other sizes (Image → Scale Image)

## 🤖 Method 4: Using Node.js Script

Create a script using `canvas` package:

```javascript
// generate-icons.js
const { createCanvas } = require('canvas');
const fs = require('fs');

const sizes = [16, 48, 128];

sizes.forEach(size => {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  // Gradient background
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  
  // Add text
  ctx.fillStyle = 'white';
  ctx.font = `bold ${size * 0.6}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('⏱️', size / 2, size / 2);
  
  // Save
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(`extension/icons/icon${size}.png`, buffer);
  console.log(`Created icon${size}.png`);
});
```

Run:
```bash
npm install canvas
node generate-icons.js
```

## 📱 Method 5: Using Canva (Free)

1. Go to https://www.canva.com/
2. Create custom size: 128x128 pixels
3. Add gradient background (use our colors)
4. Add text or emoji
5. Add rounded corners effect
6. Download as PNG
7. Resize for other sizes at https://www.iloveimg.com/resize-image

## ✅ Quick Placeholder Icons

If you just want to test the extension quickly, use this temporary method:

**Using Emoji as Icon:**
1. Go to https://emojipedia.org/timer-clock/
2. Right-click the timer emoji → Save image
3. Resize to 16x16, 48x48, 128x128 at https://www.iloveimg.com/resize-image
4. Save as `icon16.png`, `icon48.png`, `icon128.png`

## 🔍 Verification

After creating icons, verify they work:

1. **Check Files:**
   ```
   extension/icons/
   ├── icon16.png  (16x16 pixels)
   ├── icon48.png  (48x48 pixels)
   └── icon128.png (128x128 pixels)
   ```

2. **Load Extension:**
   - Go to `chrome://extensions/`
   - Load unpacked
   - Should see your icon

3. **Check Quality:**
   - Icon should be clear at all sizes
   - Colors should match gradient
   - Transparent or rounded corners look best

## 🎨 Design Tips

- **Keep it simple**: Icons are small, avoid details
- **High contrast**: White on gradient works well
- **Recognizable**: Use timer ⏱️, clock 🕐, or "PT" text
- **Consistent**: Match the app's purple/blue gradient theme
- **Test**: View at actual size (16px especially)

## 📦 Pre-made Icons

If you want, you can find free icons at:
- **Flaticon**: https://www.flaticon.com/ (search "timer")
- **IconFinder**: https://www.iconfinder.com/
- **Icons8**: https://icons8.com/
- **Font Awesome**: https://fontawesome.com/

Just make sure to:
- Check the license
- Give attribution if required
- Resize to 16x16, 48x48, 128x128
- Apply gradient color if needed

---

**Need help?** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for common issues.
