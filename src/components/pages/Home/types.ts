import type { RefObject } from 'react';

export type HomeProps = {
  navRef?: RefObject<HTMLElement | null>;
  preloaderRef?: RefObject<HTMLDivElement | null>;
  preloaderCopyRef?: RefObject<HTMLDivElement | null>;
  preloaderCounterRef?: RefObject<HTMLDivElement | null>;
  preloaderRevealerRef?: RefObject<HTMLDivElement | null>;
};
