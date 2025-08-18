import React from 'react';

export const sectionMap: Record<
  string,
  React.LazyExoticComponent<React.ComponentType<any>>
> = {
  'hero-image': React.lazy(() => import('./hero-image')),
  // Add more sections here
};
