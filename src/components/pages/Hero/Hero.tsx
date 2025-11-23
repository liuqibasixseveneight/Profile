import { forwardRef, useRef } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { TwoLayeredButton } from '../../ui/atoms';
import { HeroTitle } from './components';
import { HeroContent, HeroImage, HeroWrapper } from './Hero.styles';

type HeroComponentProps = {
  heroImageRef?: RefObject<HTMLDivElement | null>;
  heroContentRef?: RefObject<HTMLDivElement | null>;
};

export const Hero = forwardRef<
  HTMLElement,
  HeroComponentProps & { ref?: never }
>(({ heroImageRef, heroContentRef }, ref) => {
  const heroTitleRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const heroImage = heroImageRef?.current;
    let heroWrapper: HTMLElement | null = null;
    if (ref && typeof ref === 'object' && 'current' in ref) {
      const refObj = ref as RefObject<HTMLElement | null>;
      heroWrapper = refObj.current;
    }
    const title = heroTitleRef.current;

    if (!heroImage || !heroWrapper) return;

    gsap.set(heroImage, {
      filter: 'hue-rotate(0deg)',
      transformOrigin: 'center center',
    });

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: heroWrapper,
        start: 'top top',
        end: '+=500%',
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    const fadeTargets = [title, heroImage].filter(Boolean) as Element[];

    scrollTl
      .fromTo(
        heroImage,
        {
          filter: 'hue-rotate(0deg) blur(0px)',
          rotation: 0,
          scale: 1,
        },
        {
          filter: 'hue-rotate(180deg) blur(100px)',
          ease: 'none',
          rotation: 25,
          scale: 4,
        }
      )
      .to(
        fadeTargets,
        {
          opacity: 0,
          ease: 'none',
        },
        '-=20%'
      );
  }, [heroImageRef, ref, heroTitleRef]);

  return (
    <HeroWrapper ref={ref}>
      <div
        aria-hidden='true'
        style={{
          height: '200svh',
          pointerEvents: 'none',
          width: '100%',
        }}
      />

      <HeroImage ref={heroImageRef}>
        <img
          src='/images/hero-splash-3.jpg'
          alt='Hero image'
          loading='eager'
          fetchPriority='high'
        />
      </HeroImage>

      <HeroTitle ref={heroTitleRef} />

      <HeroContent ref={heroContentRef}>
        <TwoLayeredButton href='/' />
      </HeroContent>
    </HeroWrapper>
  );
});
