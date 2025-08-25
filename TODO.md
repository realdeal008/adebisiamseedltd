# TODO List for Next.js Image Optimization

## Completed Tasks
- [x] Updated `src/component/portfolio.tsx` - Replaced `<img>` tags with Next.js `<Image>` components
- [x] Updated `src/component/service.tsx` - Replaced `<img>` tags with Next.js `<Image>` components and fixed TypeScript errors

## Pending Tasks
- [ ] Check if there are any other components with `<img>` tags that need to be converted to Next.js `<Image>` components
- [ ] Test the application to ensure all images load correctly
- [ ] Verify that the animations and styling work properly after the changes

## Notes
- The TypeScript errors in service.tsx were related to Framer Motion variants and have been resolved by simplifying the transition properties
- All external image URLs are using HTTPS and are from trusted sources (Unsplash)
- The Image components are using layout="fill" and objectFit="cover" for proper responsive behavior
