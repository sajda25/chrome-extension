# Icon Files Needed

The extension requires icon files in the following sizes:
- 16x16 pixels (icon16.png)
- 48x48 pixels (icon48.png)  
- 128x128 pixels (icon128.png)

## Creating Icons

You can create icons using any of these methods:

### Option 1: Use an Online Icon Generator
1. Go to https://www.favicon-generator.org/
2. Upload your logo or design
3. Download all sizes
4. Rename and place in the `extension/icons/` folder

### Option 2: Use Figma/Canva
1. Create a 128x128 canvas
2. Design your icon (productivity-themed: clock, chart, checkmark)
3. Export as PNG at 128x128, 48x48, and 16x16

### Option 3: Use GIMP/Photoshop
1. Create new image 128x128
2. Design your icon
3. Scale and export for each size

## Icon Design Tips

**Recommended Design Elements:**
- 📊 Chart or graph symbol
- ⏱️ Clock or timer
- ✅ Checkmark for productivity
- 🎯 Target symbol
- Use purple/blue gradient (matches UI: #667eea to #764ba2)

**Technical Requirements:**
- PNG format with transparency
- Square dimensions
- Clear and recognizable at small sizes
- Matches your brand colors

## Temporary Solution

Until you create custom icons, you can:
1. Use simple colored squares
2. Use free icon packs from:
   - https://www.flaticon.com/
   - https://icons8.com/
   - https://www.iconfinder.com/

## Placement

Save all icon files in:
```
extension/icons/
├── icon16.png
├── icon48.png
└── icon128.png
```

The extension won't load properly without these files, so creating them is essential!
