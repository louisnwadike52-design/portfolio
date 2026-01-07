# Placeholder Images Guide

This portfolio currently uses placeholder images for projects. Follow these instructions to add your actual project screenshots:

## Steps to Add Your Images

### 1. Prepare Your Screenshots

Take high-quality screenshots of your projects. Recommended sizes:
- **Project thumbnails**: 1200x800px (landscape, 3:2 ratio)
- **Project detail images**: 1920x1080px (landscape, 16:9 ratio)
- **Profile photo**: 800x800px (square)

### 2. Save Images

Place your screenshots in the `public/images/` directory with these filenames:

```
public/images/
├── steelo.jpg
├── juicyodds.jpg
├── lazersync.jpg
├── vuvaa.jpg
├── kingmakers.jpg
└── layer0.jpg
```

### 3. Update Data References

The `lib/data.ts` file already references these images:
- `/images/steelo-placeholder.jpg`
- `/images/juicyodds-placeholder.jpg`
- `/images/lazersync-placeholder.jpg`
- `/images/vuvaa-placeholder.jpg`
- `/images/kingmakers-placeholder.jpg`
- `/images/layer0-placeholder.jpg`

Simply replace `-placeholder` with the actual image, or update the paths in `lib/data.ts`:

```typescript
// In lib/data.ts
{
  id: 'steelo',
  image: '/images/steelo.jpg', // Update this line
  // ... rest of the data
}
```

## Tips for Great Screenshots

1. **Show the best features** - Capture the most impressive parts of your project
2. **Use high resolution** - At least 1920px wide for best quality
3. **Good lighting** - Ensure the interface is clear and readable
4. **Include UI elements** - Show navigation, buttons, and interactive elements
5. **Consistent style** - Try to maintain a similar style across all screenshots

## Alternative: Use Live Website Previews

Instead of static screenshots, you can use services like:
- **Screenshot API** - Automated screenshot services
- **URL to Image** - Services that convert URLs to images
- **Browserstack** - For consistent screenshots across browsers

## Current Implementation

The portfolio uses gradient placeholders with the first letter of the project name. These will automatically be replaced once you add your actual images to the `public/images/` directory.
