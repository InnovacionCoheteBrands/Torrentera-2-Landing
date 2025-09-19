import { lazy, Suspense } from 'react';

// Lazy-loaded components for better performance
export const LazyAmenities = lazy(() => import('./Amenities'));
export const LazyProperties = lazy(() => import('./Properties'));
export const LazyLocationBenefits = lazy(() => import('./LocationBenefits'));
export const LazyResortCarousel = lazy(() => import('./ResortCarousel'));

// Loading skeletons for better UX
const SectionSkeleton = ({ height = "600px" }: { height?: string }) => (
  <div 
    className="w-full bg-muted animate-pulse rounded-lg"
    style={{ height }}
  />
);

// Wrapped components with Suspense
export const AmenitiesWithSuspense = () => (
  <Suspense fallback={<SectionSkeleton height="700px" />}>
    <LazyAmenities />
  </Suspense>
);

export const PropertiesWithSuspense = () => (
  <Suspense fallback={<SectionSkeleton height="800px" />}>
    <LazyProperties />
  </Suspense>
);

export const LocationBenefitsWithSuspense = () => (
  <Suspense fallback={<SectionSkeleton height="600px" />}>
    <LazyLocationBenefits />
  </Suspense>
);

export const ResortCarouselWithSuspense = () => (
  <Suspense fallback={<SectionSkeleton height="500px" />}>
    <LazyResortCarousel />
  </Suspense>
);