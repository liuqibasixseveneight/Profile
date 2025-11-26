import type { VerticalProgressScrollbarProps } from './types';
import {
  ScrollbarContent,
  ScrollbarIncrement,
  ScrollbarMarker,
  ScrollbarMarkerDot,
  ScrollbarThumb,
  ScrollbarTrack,
} from './VerticalProgressScrollbar.styles';

export const VerticalProgressScrollbar = ({
  isVisible,
  scrollbarTrackRef,
  scrollbarContentRef,
  scrollbarThumbRef,
  increment20Ref,
  increment40Ref,
  increment60Ref,
  increment80Ref,
  scrollbarMarkerRef,
}: VerticalProgressScrollbarProps) => {
  if (!isVisible) {
    return null;
  }

  return (
    <ScrollbarTrack ref={scrollbarTrackRef}>
      <ScrollbarContent ref={scrollbarContentRef}>
        <ScrollbarThumb ref={scrollbarThumbRef} />
        <ScrollbarIncrement ref={increment20Ref} style={{ top: '20%' }} />
        <ScrollbarIncrement ref={increment40Ref} style={{ top: '40%' }} />
        <ScrollbarIncrement ref={increment60Ref} style={{ top: '60%' }} />
        <ScrollbarIncrement ref={increment80Ref} style={{ top: '80%' }} />
      </ScrollbarContent>
      <ScrollbarMarker ref={scrollbarMarkerRef}>
        <ScrollbarMarkerDot />
      </ScrollbarMarker>
    </ScrollbarTrack>
  );
};

