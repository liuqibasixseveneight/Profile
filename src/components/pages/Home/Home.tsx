import { useMemo, useRef } from 'react';

import type { HomeProps } from './types';
import { HomeWrapper } from './Home.styles';
import { About, Hero, Projects } from '../index';
import { VerticalProgressScrollbar } from '../../ui/organisms';
import { useHomeAnimations } from './animations';
import { usePreloaderStore } from '../../../store';

export const Home = ({
  navRef,
  preloaderRef,
  preloaderCopyRef,
  preloaderCounterRef,
  preloaderRevealerRef,
}: HomeProps) => {
  const heroImageRef = useRef<HTMLDivElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const heroWrapperRef = useRef<HTMLElement | null>(null);
  const homeWrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollbarTrackRef = useRef<HTMLDivElement | null>(null);
  const scrollbarContentRef = useRef<HTMLDivElement | null>(null);
  const scrollbarThumbRef = useRef<HTMLDivElement | null>(null);
  const increment20Ref = useRef<HTMLDivElement | null>(null);
  const increment40Ref = useRef<HTMLDivElement | null>(null);
  const increment60Ref = useRef<HTMLDivElement | null>(null);
  const increment80Ref = useRef<HTMLDivElement | null>(null);
  const scrollbarMarkerRef = useRef<HTMLDivElement | null>(null);
  const isPreloaderComplete = usePreloaderStore((state) => state.isComplete);

  const animationRefs = useMemo(
    () => ({
      preloaderRef: preloaderRef || { current: null },
      preloaderCopyRef: preloaderCopyRef || { current: null },
      preloaderCounterRef: preloaderCounterRef || { current: null },
      preloaderRevealerRef: preloaderRevealerRef || { current: null },
      heroImageRef,
      heroContentRef,
      navRef,
      homeWrapperRef,
      scrollbarTrackRef,
      scrollbarContentRef,
      scrollbarThumbRef,
      increment20Ref,
      increment40Ref,
      increment60Ref,
      increment80Ref,
      scrollbarMarkerRef,
    }),
    [
      navRef,
      preloaderRef,
      preloaderCopyRef,
      preloaderCounterRef,
      preloaderRevealerRef,
    ]
  );

  useHomeAnimations(animationRefs);

  return (
    <HomeWrapper ref={homeWrapperRef}>
      <VerticalProgressScrollbar
        isVisible={isPreloaderComplete}
        scrollbarTrackRef={scrollbarTrackRef}
        scrollbarContentRef={scrollbarContentRef}
        scrollbarThumbRef={scrollbarThumbRef}
        increment20Ref={increment20Ref}
        increment40Ref={increment40Ref}
        increment60Ref={increment60Ref}
        increment80Ref={increment80Ref}
        scrollbarMarkerRef={scrollbarMarkerRef}
      />

      <Hero
        ref={heroWrapperRef}
        heroImageRef={heroImageRef}
        heroContentRef={heroContentRef}
      />

      <About />
      <Projects />
    </HomeWrapper>
  );
};
