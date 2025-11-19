import { forwardRef } from 'react';
import type { RefObject } from 'react';

import type { HeroProps } from './types';
import { HeroBrand } from './components';
import { HeroContent, HeroImage, HeroWrapper } from './Hero.styles';

export const Hero = forwardRef<
  HTMLElement,
  HeroProps & {
    heroImageRef?: RefObject<HTMLDivElement | null>;
    heroContentRef?: RefObject<HTMLDivElement | null>;
  }
>(({ heroImageRef, heroContentRef }, ref) => {
  return (
    <HeroWrapper ref={ref}>
      <HeroImage ref={heroImageRef}>
        <img src='/images/hero-splash.jpg' alt='Hero image' />
      </HeroImage>

      <HeroContent ref={heroContentRef}>
        <HeroBrand />
      </HeroContent>
    </HeroWrapper>
  );
});
