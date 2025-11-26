import gsap from 'gsap';

type AnimatedNavLinkRefs = {
  wrapper: HTMLAnchorElement;
  text1: HTMLSpanElement;
  text2: HTMLSpanElement;
};

export const textScrollOnHover = (refs: AnimatedNavLinkRefs) => {
  const { wrapper, text1, text2 } = refs;

  const updateAlignment = () => {
    const text1Width = text1.offsetWidth;
    const text1Styles = window.getComputedStyle(text1);
    text2.style.width = `${text1Width}px`;
    text2.style.textAlign = text1Styles.textAlign || 'center';
  };

  updateAlignment();
  const resizeObserver = new ResizeObserver(updateAlignment);
  resizeObserver.observe(text1);

  gsap.set(text2, { x: '-50%', y: '0%' });

  const handleMouseEnter = () => {
    const wrapperRect = wrapper.getBoundingClientRect();
    const text1Rect = text1.getBoundingClientRect();
    const text2Rect = text2.getBoundingClientRect();

    const text1RelativeTop = text1Rect.top - wrapperRect.top;
    const text2RelativeTop = text2Rect.top - wrapperRect.top;
    const offsetToOriginalPosition = Math.round(
      text1RelativeTop - text2RelativeTop
    );

    const tl = gsap.timeline();
    tl.to(text1, {
      y: '-110%',
      duration: 0.5,
      ease: 'power2.out',
    }).to(
      text2,
      {
        x: '-50%',
        y: offsetToOriginalPosition,
        duration: 0.5,
        ease: 'power2.out',
      },
      '<'
    );
  };

  const handleMouseLeave = () => {
    const tl = gsap.timeline();
    tl.to(text1, {
      y: '0%',
      duration: 0.5,
      ease: 'power2.out',
    }).to(
      text2,
      {
        x: '-50%',
        y: '0%',
        duration: 0.5,
        ease: 'power2.out',
      },
      '<'
    );
  };

  wrapper.addEventListener('mouseenter', handleMouseEnter);
  wrapper.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    wrapper.removeEventListener('mouseenter', handleMouseEnter);
    wrapper.removeEventListener('mouseleave', handleMouseLeave);
    resizeObserver.disconnect();
  };
};

