import { forwardRef } from 'react';
import type { RefObject } from 'react';

import {
  PreloaderCopy,
  PreloaderCopyCol,
  PreloaderCounter,
  PreloaderRevealer,
  PreloaderWrapper,
} from './Preloader.styles';

type PreloaderComponentProps = {
  preloaderCopyRef?: RefObject<HTMLDivElement | null>;
  preloaderCounterRef?: RefObject<HTMLDivElement | null>;
  preloaderRevealerRef?: RefObject<HTMLDivElement | null>;
};

export const Preloader = forwardRef<HTMLDivElement, PreloaderComponentProps>(
  ({ preloaderCopyRef, preloaderCounterRef, preloaderRevealerRef }, ref) => {
    return (
      <PreloaderWrapper ref={ref}>
        <PreloaderRevealer ref={preloaderRevealerRef} />

        <PreloaderCopy ref={preloaderCopyRef}>
          <PreloaderCopyCol>
            <p>Frontend developer</p>
          </PreloaderCopyCol>

          <PreloaderCopyCol>
            <p>J-LYTN</p>
          </PreloaderCopyCol>
        </PreloaderCopy>

        <PreloaderCounter ref={preloaderCounterRef}>
          <p>0%</p>
        </PreloaderCounter>
      </PreloaderWrapper>
    );
  }
);
