import { useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { splitTextIntoLines, splitTextIntoChars } from '../../../../animations';

type AboutAnimationRefs = {
  aboutWrapperRef: RefObject<HTMLDivElement | null>;
  aboutContainerRef: RefObject<HTMLDivElement | null>;
  aboutTitleRef: RefObject<HTMLHeadingElement | null>;
  aboutEmojiRef: RefObject<HTMLDivElement | null>;
  aboutParagraphRefs: RefObject<HTMLParagraphElement | null>[];
};

export const useAboutAnimations = (refs: AboutAnimationRefs) => {
  const scrollTriggerRefs = useRef<ScrollTrigger[]>([]);

  useGSAP(() => {
    const {
      aboutWrapperRef,
      aboutContainerRef,
      aboutTitleRef,
      aboutEmojiRef,
      aboutParagraphRefs,
    } = refs;

    if (
      !aboutWrapperRef.current ||
      !aboutContainerRef.current ||
      !aboutTitleRef.current ||
      !aboutEmojiRef.current ||
      !aboutParagraphRefs.every((ref) => ref.current)
    ) {
      return;
    }

    const title = aboutTitleRef.current;
    const paragraphs = aboutParagraphRefs
      .map((ref) => ref.current)
      .filter(Boolean) as HTMLElement[];

    splitTextIntoChars(title);

    paragraphs.forEach((paragraph) => {
      splitTextIntoLines(paragraph);
    });

    const titleChars = title.querySelectorAll('.char');
    const paragraphLines = paragraphs.flatMap((p) =>
      Array.from(p.querySelectorAll('.line'))
    );

    gsap.set(titleChars, {
      opacity: 0,
      y: 80,
      rotationX: -90,
      transformOrigin: 'center bottom',
    });

    paragraphs.forEach((paragraph) => {
      gsap.set(paragraph, {
        opacity: 0,
      });
    });

    gsap.set(paragraphLines, {
      opacity: 0,
      y: 40,
      clipPath: 'inset(100% 0 0 0)',
    });

    const container = aboutContainerRef.current;

    const pinScrollTrigger = ScrollTrigger.create({
      trigger: aboutWrapperRef.current,
      start: 'top top',
      end: 'bottom top',
      pin: container,
      pinSpacing: true,
      anticipatePin: 1,
    });

    scrollTriggerRefs.current.push(pinScrollTrigger);

    gsap.to(container, {
      yPercent: -50,
      scrollTrigger: {
        trigger: aboutWrapperRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutWrapperRef.current,
        start: 'top top',
        end: '+=20%',
        scrub: 1.2,
      },
    });

    const titleScrollTrigger = titleTl.scrollTrigger;
    if (titleScrollTrigger) {
      scrollTriggerRefs.current.push(titleScrollTrigger);
    }

    titleTl.to(titleChars, {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 1.2,
      stagger: {
        amount: 1,
        from: 'start',
      },
      ease: 'power4.out',
    });

    paragraphs.forEach((paragraph, index) => {
      const lines = paragraph.querySelectorAll('.line');
      const isFirst = index === 0;

      if (isFirst) {
        gsap.set(paragraph, {
          opacity: 1,
        });
      }

      const paragraphTl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutWrapperRef.current,
          start: `+=${20 + index * 30}%`,
          end: `+=${30 + index * 30}%`,
          scrub: 1,
        },
      });

      const paragraphScrollTrigger = paragraphTl.scrollTrigger;
      if (paragraphScrollTrigger) {
        scrollTriggerRefs.current.push(paragraphScrollTrigger);
      }

      if (isFirst) {
        paragraphTl
          .to(lines, {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0 0 0)',
            duration: 0.6,
            stagger: {
              amount: 0.4,
              from: 'start',
            },
            ease: 'power3.out',
          })
          .to(
            paragraph,
            {
              scale: 1.06,
              duration: 1.8,
              ease: 'expo.out',
            },
            '-=0.2'
          )
          .to(
            paragraph,
            {
              scale: 1,
              duration: 1.4,
              ease: 'expo.in',
            },
            '-=0.6'
          )
          .to(
            paragraph,
            {
              opacity: 0,
              y: -30,
              duration: 0.8,
              ease: 'power2.in',
            },
            '+=0.5'
          );
      } else {
        const prevParagraph = paragraphs[index - 1];

        paragraphTl
          .to(prevParagraph, {
            opacity: 0,
            y: -30,
            duration: 0.8,
            ease: 'power2.in',
          })
          .to(
            paragraph,
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power2.out',
            },
            '-=0.4'
          )
          .to(lines, {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0 0 0)',
            duration: 0.6,
            stagger: {
              amount: 0.4,
              from: 'start',
            },
            ease: 'power3.out',
          })
          .to(
            paragraph,
            {
              scale: 1.06,
              duration: 1.8,
              ease: 'expo.out',
            },
            '-=0.2'
          )
          .to(
            paragraph,
            {
              scale: 1,
              duration: 1.4,
              ease: 'expo.in',
            },
            '-=0.6'
          );

        if (index < paragraphs.length - 1) {
          paragraphTl.to(
            paragraph,
            {
              opacity: 0,
              y: -30,
              duration: 0.8,
              ease: 'power2.in',
            },
            '+=0.5'
          );
        }
      }
    });

    const emoji = aboutEmojiRef.current;

    gsap.set(emoji, {
      opacity: 0,
      scale: 0.8,
      rotation: -20,
    });

    const emojiTl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutWrapperRef.current,
        start: 'top top',
        end: '+=40%',
        scrub: 1,
      },
    });

    const emojiScrollTrigger = emojiTl.scrollTrigger;
    if (emojiScrollTrigger) {
      scrollTriggerRefs.current.push(emojiScrollTrigger);
    }

    emojiTl
      .to(emoji, {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
      .to(
        emoji,
        {
          rotation: 20,
          duration: 0.3,
          ease: 'power1.inOut',
          repeat: 3,
          yoyo: true,
        },
        '-=0.2'
      )
      .to(emoji, {
        rotation: 0,
        duration: 0.4,
        ease: 'power2.out',
      });

    ScrollTrigger.refresh();

    return () => {
      scrollTriggerRefs.current.forEach((st) => st?.kill());
      scrollTriggerRefs.current = [];
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === aboutWrapperRef.current) {
          st.kill();
        }
      });
    };
  }, [refs]);
};
