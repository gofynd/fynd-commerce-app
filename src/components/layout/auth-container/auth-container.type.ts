import {ReactNode} from 'react';

/**
 * Props for AuthContainer component.
 * - bannerAlignment: determines banner position or absence
 * - bannerImage: URL string for the banner image
 * - children: content to render in the container
 */
export type AuthContainerProps = {
  bannerAlignment?: 'no_banner' | 'left_banner' | 'right_banner';
  bannerImage?: string;
  children: ReactNode;
};
