import type { RefObject } from 'react';

export type VerticalProgressScrollbarProps = {
  isVisible: boolean;
  scrollbarTrackRef: RefObject<HTMLDivElement | null>;
  scrollbarContentRef: RefObject<HTMLDivElement | null>;
  scrollbarThumbRef: RefObject<HTMLDivElement | null>;
  increment20Ref: RefObject<HTMLDivElement | null>;
  increment40Ref: RefObject<HTMLDivElement | null>;
  increment60Ref: RefObject<HTMLDivElement | null>;
  increment80Ref: RefObject<HTMLDivElement | null>;
  scrollbarMarkerRef: RefObject<HTMLDivElement | null>;
};

