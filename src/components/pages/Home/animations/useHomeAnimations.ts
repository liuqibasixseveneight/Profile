import { useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { splitTextIntoLines } from '../../../../animations';
import { animateCounter } from '../../../../animations/animateCounter';
import { usePreloaderStore } from '../../../../store';

type HomeAnimationRefs = {
  preloaderRef: RefObject<HTMLDivElement | null>;
  preloaderCopyRef: RefObject<HTMLDivElement | null>;
  preloaderCounterRef: RefObject<HTMLDivElement | null>;
  preloaderRevealerRef: RefObject<HTMLDivElement | null>;
  heroImageRef: RefObject<HTMLDivElement | null>;
  heroContentRef: RefObject<HTMLDivElement | null>;
  navRef?: RefObject<HTMLElement | null>;
  homeWrapperRef: RefObject<HTMLDivElement | null>;
  scrollbarTrackRef: RefObject<HTMLDivElement | null>;
  scrollbarContentRef: RefObject<HTMLDivElement | null>;
  scrollbarThumbRef: RefObject<HTMLDivElement | null>;
  increment20Ref: RefObject<HTMLDivElement | null>;
  increment40Ref: RefObject<HTMLDivElement | null>;
  increment60Ref: RefObject<HTMLDivElement | null>;
  increment80Ref: RefObject<HTMLDivElement | null>;
  scrollbarMarkerRef: RefObject<HTMLDivElement | null>;
};

export const useHomeAnimations = (refs: HomeAnimationRefs) => {
  const setPreloaderComplete = usePreloaderStore((state) => state.setComplete);
  const isPreloaderComplete = usePreloaderStore((state) => state.isComplete);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const scrollbarScrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useGSAP(() => {
    const {
      preloaderRef,
      preloaderCopyRef,
      preloaderCounterRef,
      preloaderRevealerRef,
      heroImageRef,
      heroContentRef,
      navRef,
      homeWrapperRef,
    } = refs;

    if (
      !preloaderRef.current ||
      !preloaderCopyRef.current ||
      !preloaderCounterRef.current ||
      !preloaderRevealerRef.current ||
      !navRef?.current ||
      !heroImageRef.current ||
      !heroContentRef.current ||
      !homeWrapperRef.current
    ) {
      return;
    }

    const copyParagraphs = preloaderCopyRef.current.querySelectorAll('p');
    const counterParagraph = preloaderCounterRef.current.querySelector('p');

    copyParagraphs.forEach((p) => splitTextIntoLines(p));
    if (counterParagraph) {
      splitTextIntoLines(counterParagraph);
    }

    gsap.set([navRef.current, heroImageRef.current, heroContentRef.current], {
      y: '35svh',
    });

    const cleanupCounter = animateCounter(counterParagraph, {
      duration: 3,
      delay: 1,
    });

    const copyLines = preloaderCopyRef.current.querySelectorAll('.line');
    const counterLines = preloaderCounterRef.current.querySelectorAll('.line');
    const allLines = [...Array.from(copyLines), ...Array.from(counterLines)];

    const tl = gsap.timeline();
    timelineRef.current = tl;

    tl.to(allLines, {
      y: '0%',
      duration: 1,
      stagger: 0.075,
      ease: 'power3.out',
      delay: 1,
    })
      .to(
        preloaderRevealerRef.current,
        {
          scale: 0.1,
          duration: 0.75,
          ease: 'power2.out',
        },
        '<'
      )
      .to(preloaderRevealerRef.current, {
        scale: 0.25,
        duration: 1,
        ease: 'power3.out',
      })
      .to(preloaderRevealerRef.current, {
        scale: 0.5,
        duration: 0.75,
        ease: 'power3.out',
      })
      .to(preloaderRevealerRef.current, {
        scale: 0.75,
        duration: 0.5,
        ease: 'power2.out',
      })
      .to(preloaderRevealerRef.current, {
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        onComplete: () => {
          setPreloaderComplete();
        },
      })
      .to(
        preloaderRef.current,
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
          duration: 1.25,
          ease: 'power3.out',
        },
        '-=1'
      )
      .to(
        [navRef.current, heroImageRef.current, heroContentRef.current],
        {
          y: '0%',
          duration: 1.25,
          ease: 'power3.out',
        },
        '<'
      );

    return () => {
      cleanupCounter?.();
      timelineRef.current?.kill();
      timelineRef.current = null;
    };
  }, [refs, setPreloaderComplete]);

  useGSAP(() => {
    const {
      homeWrapperRef,
      scrollbarTrackRef,
      scrollbarContentRef,
      scrollbarThumbRef,
      increment20Ref,
      increment40Ref,
      increment60Ref,
      increment80Ref,
      scrollbarMarkerRef,
    } = refs;

    if (
      !isPreloaderComplete ||
      !homeWrapperRef.current ||
      !scrollbarTrackRef.current ||
      !scrollbarContentRef.current ||
      !scrollbarThumbRef.current ||
      !increment20Ref.current ||
      !increment40Ref.current ||
      !increment60Ref.current ||
      !increment80Ref.current ||
      !scrollbarMarkerRef.current
    ) {
      return;
    }

    gsap.set(scrollbarTrackRef.current, {
      opacity: 0,
      x: 20,
    });

    gsap.set(scrollbarContentRef.current, {
      clipPath: 'inset(100% 0 0 0)',
    });

    gsap.set(scrollbarThumbRef.current, {
      scaleY: 0,
    });

    gsap.set(scrollbarMarkerRef.current, {
      opacity: 0,
      scale: 0,
      top: '0%',
      xPercent: -50,
      yPercent: -50,
    });

    gsap.set(
      [
        increment20Ref.current,
        increment40Ref.current,
        increment60Ref.current,
        increment80Ref.current,
      ],
      {
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        height: '1px',
        opacity: 0,
        scaleX: 0,
      }
    );

    const scrollbarEntranceTl = gsap.timeline();

    scrollbarEntranceTl
      .to(scrollbarTrackRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: 'power3.out',
      })
      .to(
        scrollbarContentRef.current,
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 0.6,
          ease: 'power3.out',
        },
        '<'
      )
      .to(
        [
          increment20Ref.current,
          increment40Ref.current,
          increment60Ref.current,
          increment80Ref.current,
        ],
        {
          opacity: 1,
          scaleX: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
        },
        '-=0.4'
      )
      .to(
        scrollbarMarkerRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'back.out(1.7)',
        },
        '-=0.2'
      );

    const scrollbarScrollTrigger = ScrollTrigger.create({
      trigger: homeWrapperRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const progress = self.progress;

        if (
          scrollbarMarkerRef.current &&
          scrollbarThumbRef.current &&
          scrollbarTrackRef.current
        ) {
          const markerTop = progress * 100;
          const thumbScale = Math.min(progress, 1);

          gsap.set(scrollbarMarkerRef.current, {
            top: `${markerTop}%`,
          });

          gsap.set(scrollbarThumbRef.current, {
            scaleY: thumbScale,
          });
        } else if (scrollbarThumbRef.current) {
          gsap.set(scrollbarThumbRef.current, {
            scaleY: Math.min(progress, 1),
          });
        }
      },
    });

    scrollbarScrollTriggerRef.current = scrollbarScrollTrigger;

    return () => {
      scrollbarScrollTriggerRef.current?.kill();
      scrollbarScrollTriggerRef.current = null;
    };
  }, [refs, isPreloaderComplete]);
};
