import { useRef } from 'react';
import { useGSAP } from '@gsap/react';

import { textScrollOnHover } from '../../../../animations';
import type { AnimatedNavLinkProps } from './types';
import {
  AnimatedLinkWrapper,
  AnimatedLinkText,
  Underline,
} from './AnimatedNavLink.styles';

export const AnimatedNavLink = ({
  to,
  children,
  variant = 'default',
  ...props
}: AnimatedNavLinkProps) => {
  const wrapperRef = useRef<HTMLAnchorElement>(null);
  const text1Ref = useRef<HTMLSpanElement>(null);
  const text2Ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const text1 = text1Ref.current;
      const text2 = text2Ref.current;

      if (!wrapper || !text1 || !text2) return;

      return textScrollOnHover({ wrapper, text1, text2 });
    },
    { scope: wrapperRef }
  );

  return (
    <AnimatedLinkWrapper ref={wrapperRef} to={to} $variant={variant} {...props}>
      <AnimatedLinkText ref={text1Ref}>{children}</AnimatedLinkText>
      <AnimatedLinkText ref={text2Ref} aria-hidden='true'>
        {children}
      </AnimatedLinkText>
      <Underline aria-hidden='true' />
    </AnimatedLinkWrapper>
  );
};
