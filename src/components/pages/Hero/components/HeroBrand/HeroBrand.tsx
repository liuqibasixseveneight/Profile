import { useRef } from 'react';
import { useGSAP } from '@gsap/react';

import { textScrollOnHover } from '../../../../../animations';
import {
  HeroBrandLink,
  HeroBrandLinkText,
  HeroBrandName,
  HeroBrandWrapper,
} from './HeroBrand.styles';

export const HeroBrand = () => {
  const linkWrapperRef = useRef<HTMLAnchorElement>(null);
  const linkText1Ref = useRef<HTMLSpanElement>(null);
  const linkText2Ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const wrapper = linkWrapperRef.current;
      const text1 = linkText1Ref.current;
      const text2 = linkText2Ref.current;

      if (!wrapper || !text1 || !text2) return;

      return textScrollOnHover({ wrapper, text1, text2 });
    },
    { scope: linkWrapperRef }
  );

  return (
    <HeroBrandWrapper>
      <HeroBrandName>[ J-LYTN ]</HeroBrandName>
      <HeroBrandLink>
        <a ref={linkWrapperRef} href='/'>
          <HeroBrandLinkText ref={linkText1Ref}>Get in touch</HeroBrandLinkText>
          <HeroBrandLinkText ref={linkText2Ref} aria-hidden='true'>
            Get in touch
          </HeroBrandLinkText>
        </a>
      </HeroBrandLink>
    </HeroBrandWrapper>
  );
};

