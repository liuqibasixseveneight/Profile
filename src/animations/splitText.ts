import { SplitText } from 'gsap/SplitText';

type SplitMask = 'lines' | 'words' | 'chars';

interface SplitOptions {
  type?: SplitMask | SplitMask[];
  mask?: SplitMask;
  linesClass?: string;
}

export const splitTextIntoLines = (
  selector: string | Element | Element[] | NodeListOf<Element>,
  options: SplitOptions = {}
) => {
  const defaults = {
    type: (options.type ?? 'lines') as string,
    mask: options.mask ?? 'lines',
    linesClass: options.linesClass ?? 'line',
  };

  return SplitText.create(selector, defaults);
};



