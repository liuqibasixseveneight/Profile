import { forwardRef, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { HeroTitleWrapper } from './HeroTitle.styles';
import { splitTextIntoChars } from '../../../../../animations';
import { usePreloaderStore } from '../../../../../store';

export const HeroTitle = forwardRef<HTMLDivElement>((_, ref) => {
  const homeTitleRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);
  const splitResultRef = useRef<ReturnType<typeof splitTextIntoChars> | null>(
    null
  );
  const isPreloaderComplete = usePreloaderStore((state) => state.isComplete);

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      homeTitleRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref]
  );

  useGSAP(
    () => {
      if (
        !isPreloaderComplete ||
        hasAnimatedRef.current ||
        !homeTitleRef.current
      ) {
        return;
      }

      if (!splitResultRef.current) {
        splitResultRef.current = splitTextIntoChars(homeTitleRef.current);
      }

      const splitResult = splitResultRef.current;
      if (!splitResult) return;

      const chars = Array.isArray(splitResult)
        ? splitResult[0]?.chars
        : splitResult.chars;

      if (!chars?.length) return;

      const validChars = chars.filter(
        (char: unknown): char is Element => char instanceof Element
      );

      if (!validChars.length) return;

      hasAnimatedRef.current = true;

      gsap.set(homeTitleRef.current, {
        display: 'block',
        opacity: 1,
      });
      gsap.set(validChars, {
        opacity: 0,
        y: 75,
        rotation: 'random(-20,20)',
      });

      gsap.to(validChars, {
        opacity: 1,
        y: 0,
        rotation: 0,
        duration: 1,
        ease: 'back',
        stagger: 0.05,
      });
    },
    { scope: homeTitleRef, dependencies: [isPreloaderComplete] }
  );

  return <HeroTitleWrapper ref={setRef}>J-LYTN</HeroTitleWrapper>;
});
