import { useMemo, useRef } from 'react';

import type { HomeProps } from './types';
import {
  HomeWrapper,
  ScrollbarTrack,
  ScrollbarThumb,
  ScrollbarIncrement,
  ScrollbarMarker,
  ScrollbarMarkerDot,
} from './Home.styles';
import { About, Hero, Preloader } from '../index';
import { useHomeAnimations } from './animations';
import { usePreloaderStore } from '../../../store';

export const Home = ({ navRef }: HomeProps) => {
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const preloaderCopyRef = useRef<HTMLDivElement | null>(null);
  const preloaderCounterRef = useRef<HTMLDivElement | null>(null);
  const preloaderRevealerRef = useRef<HTMLDivElement | null>(null);
  const heroImageRef = useRef<HTMLDivElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const heroWrapperRef = useRef<HTMLElement | null>(null);
  const homeWrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollbarTrackRef = useRef<HTMLDivElement | null>(null);
  const scrollbarThumbRef = useRef<HTMLDivElement | null>(null);
  const increment20Ref = useRef<HTMLDivElement | null>(null);
  const increment40Ref = useRef<HTMLDivElement | null>(null);
  const increment60Ref = useRef<HTMLDivElement | null>(null);
  const increment80Ref = useRef<HTMLDivElement | null>(null);
  const scrollbarMarkerRef = useRef<HTMLDivElement | null>(null);
  const isPreloaderComplete = usePreloaderStore((state) => state.isComplete);

  const animationRefs = useMemo(
    () => ({
      preloaderRef,
      preloaderCopyRef,
      preloaderCounterRef,
      preloaderRevealerRef,
      heroImageRef,
      heroContentRef,
      navRef,
      homeWrapperRef,
      scrollbarTrackRef,
      scrollbarThumbRef,
      increment20Ref,
      increment40Ref,
      increment60Ref,
      increment80Ref,
      scrollbarMarkerRef,
    }),
    [navRef]
  );

  useHomeAnimations(animationRefs);

  return (
    <HomeWrapper ref={homeWrapperRef}>
      {isPreloaderComplete && (
        <ScrollbarTrack ref={scrollbarTrackRef}>
          <ScrollbarThumb ref={scrollbarThumbRef} />
          <ScrollbarMarker ref={scrollbarMarkerRef}>
            <ScrollbarMarkerDot />
          </ScrollbarMarker>
          <ScrollbarIncrement ref={increment20Ref} style={{ top: '20%' }} />
          <ScrollbarIncrement ref={increment40Ref} style={{ top: '40%' }} />
          <ScrollbarIncrement ref={increment60Ref} style={{ top: '60%' }} />
          <ScrollbarIncrement ref={increment80Ref} style={{ top: '80%' }} />
        </ScrollbarTrack>
      )}

      <Preloader
        ref={preloaderRef}
        preloaderCopyRef={preloaderCopyRef}
        preloaderCounterRef={preloaderCounterRef}
        preloaderRevealerRef={preloaderRevealerRef}
      />

      <Hero
        ref={heroWrapperRef}
        heroImageRef={heroImageRef}
        heroContentRef={heroContentRef}
      />

      <About />
    </HomeWrapper>
  );
};
