import { useRef } from 'react';
import { useGSAP } from '@gsap/react';

import { textScrollOnHover } from '../../../../animations';
import type { TwoLayeredButtonProps } from './types';
import {
  TwoLayeredButtonBrandName,
  TwoLayeredButtonLink,
  TwoLayeredButtonLinkContainer,
  TwoLayeredButtonText,
  TwoLayeredButtonWrapper,
} from './TwoLayeredButton.styles';

export const TwoLayeredButton = ({
  brandName = '[ J-LYTN ]',
  buttonText = 'Get in touch',
  href = '#',
  ...anchorProps
}: TwoLayeredButtonProps) => {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const text1Ref = useRef<HTMLSpanElement>(null);
  const text2Ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const wrapper = linkRef.current;
      const text1 = text1Ref.current;
      const text2 = text2Ref.current;

      if (!wrapper || !text1 || !text2) return;

      return textScrollOnHover({ wrapper, text1, text2 });
    },
    { scope: linkRef }
  );

  return (
    <TwoLayeredButtonWrapper>
      <TwoLayeredButtonBrandName>{brandName}</TwoLayeredButtonBrandName>
      <TwoLayeredButtonLinkContainer>
        <TwoLayeredButtonLink ref={linkRef} href={href} {...anchorProps}>
          <TwoLayeredButtonText ref={text1Ref}>
            {buttonText}
          </TwoLayeredButtonText>
          <TwoLayeredButtonText ref={text2Ref} aria-hidden='true'>
            {buttonText}
          </TwoLayeredButtonText>
        </TwoLayeredButtonLink>
      </TwoLayeredButtonLinkContainer>
    </TwoLayeredButtonWrapper>
  );
};
