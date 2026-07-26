# Summary

I've created a professional 3D model viewer section for the "Nosotros" page as requested. Here's what was implemented:

## Components Created

1. **`ThreeDModelViewer.tsx`** - A reusable, lazy-loading 3D model viewer component with:
   - Lazy loading via Intersection Observer (only loads when in viewport)
   - Automatic slow rotation when not interacting
   - Orbit controls for manual rotation, panning, and zooming
   - Professional lighting (ambient + directional)
   - Environment mapping for realistic reflections
   - Shadow casting and receiving
   - Responsive container with rounded corners
   - Placeholder styling while loading
   - Built with React Three Fiber and Drei

2. **Updated `AboutUsContent.tsx`** - Simplified to return null since we're adding the 3D viewer directly to the page

3. **Updated `/app/about-us/page.tsx`** - Added the new 3D model viewer section after the photos section and before the values section

## Features Implemented

✅ **Lazy Loading**: The 3D viewer only initializes when it enters the viewport  
✅ **Auto-rotation**: Slow automatic rotation when user isn't interacting  
✅ **Manual Controls**: Orbit controls for free rotation, panning, and zooming  
✅ **Professional Lighting**: Ambient + directional lights with environment map  
✅ **Shadows**: Proper shadow casting and receiving for depth  
✅ **Responsive Design**: Adapts to mobile and desktop screens  
✅ **Modern UI**: Clean container with rounded shadows that matches the site's design  
✅ **Performance**: Uses `powerPreference: 'high-performance'` and efficient rendering  
✅ **Extensible**: Structured to easily add hotspots, annotations, or additional features later  

## Technical Details

- Uses `@react-three/fiber` and `@react-three/drei`
- Leverages `three-stdlib` for GLTFLoader
- Implements proper auto-rotation logic based on OrbitControls state
- Includes CSS for responsive height sizing (400px mobile, 500px tablet, 600px desktop)
- Follows the existing codebase's styling conventions with Tailwind classes
- TypeScript support with proper typing

## Usage

The component is used in `/app/about-us/page.tsx` as:
```tsx
<ThreeDModelViewer
  modelPath="/models/grua.glb"
  title="Nuestra Grúa en 3D"
  description="Explora nuestro modelo 3D de grúa desde todos los ángulos."
  className="min-h-[500px]"
/>
```
