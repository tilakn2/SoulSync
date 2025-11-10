# Implementation Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

## What's Been Created

### Landing Page (`app/page.tsx`)
- **Large 3D Book Cover** (60-70% viewport width)
- **Animated Roots** growing from corners and edges
- **Atmospheric Effects**:
  - Floating herb particles
  - Gentle light rays
  - Mist wisps
- **3D Page Flip Animation** when "Open Book" is clicked
- **Aged Parchment Background** with texture overlays

### Chat Page (`app/chat/page.tsx`)
- **Aged Paper Aesthetic** with botanical watermarks
- **Animated Root Borders** on left and right sides
- **Chatbot Interface** styled like handwritten journal entries
- **Herb Cards** styled as pressed herb specimens
- **Botanical Dividers** between sections

### Components Created

1. **AnimatedRoots.tsx** - SVG root paths that grow continuously
2. **AtmosphericEffects.tsx** - Particles, light rays, and mist
3. **PageFlip.tsx** - 3D page flip transition (available but using inline animation)
4. **BotanicalDivider.tsx** - Decorative vine dividers
5. **HerbCard.tsx** - Product cards with pressed herb aesthetic

### Configuration Files

- **tailwind.config.js** - Custom colors (sepia, walnut, cedar, forest) and animations
- **next.config.js** - Next.js configuration
- **tsconfig.json** - TypeScript with path aliases (`@/*`)
- **app/globals.css** - Global styles, fonts, and custom scrollbar
- **app/layout.tsx** - Root layout with Google Fonts

## Customization

### Changing Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  'sepia': { /* your colors */ },
  'forest': { /* your colors */ },
}
```

### Adjusting Animations

**Root Growth Speed**: Edit `components/AnimatedRoots.tsx`
- Change `duration` values in `rootPaths` array
- Lower = faster, higher = slower

**Particle Effects**: Edit `components/AtmosphericEffects.tsx`
- Adjust `duration` and `delay` in particle arrays
- Modify `opacity` ranges for intensity

**Page Flip**: Edit `app/page.tsx`
- Change `transition.duration` in the book animation
- Adjust `rotateY` values for flip angle

### Adding More Herb Cards

Edit `app/chat/page.tsx`:
```tsx
<HerbCard
  name="Your Herb Name"
  description="Description here"
  price="$XX.XX"
/>
```

### Modifying Chatbot

The chatbot in `app/chat/page.tsx` currently uses a simulated response. Replace the `setTimeout` in `handleSubmit` with your actual API call:

```tsx
const response = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({ message: userMessage }),
})
const data = await response.json()
setMessages(prev => [...prev, {
  role: 'assistant',
  content: data.response
}])
```

## Performance Tips

1. **Reduce Particle Count**: Lower the array length in `HerbParticles` and `MistWisps` if performance is an issue
2. **Disable Animations on Mobile**: Add media queries to disable heavy animations on smaller devices
3. **Lazy Load Components**: Use `next/dynamic` for components that aren't immediately visible

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS 3D transforms required for page flip
- SVG animations for roots

## Troubleshooting

### Fonts Not Loading
- Check internet connection (Google Fonts)
- Verify `app/layout.tsx` has font links
- Check browser console for CORS errors

### Animations Not Working
- Ensure Framer Motion is installed: `npm install framer-motion`
- Check browser console for errors
- Verify Tailwind is properly configured

### Styling Issues
- Run `npm run build` to check for Tailwind compilation errors
- Ensure `postcss.config.js` exists
- Clear `.next` folder and rebuild

## Next Steps

1. **Connect Real API**: Replace simulated chatbot with your actual AI API
2. **Add Product Images**: Update `HerbCard` to accept and display images
3. **Shopping Cart**: Add cart functionality to herb cards
4. **User Authentication**: Add login/signup if needed
5. **Database**: Connect to database for storing remedies and products

## File Structure

```
aapp/
├── app/
│   ├── page.tsx          # Landing page
│   ├── chat/
│   │   └── page.tsx      # Chat interface
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── AnimatedRoots.tsx
│   ├── AtmosphericEffects.tsx
│   ├── PageFlip.tsx
│   ├── BotanicalDivider.tsx
│   └── HerbCard.tsx
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── package.json
```

## Support

For issues or questions, refer to:
- Next.js Docs: https://nextjs.org/docs
- Framer Motion Docs: https://www.framer.com/motion/
- Tailwind CSS Docs: https://tailwindcss.com/docs

