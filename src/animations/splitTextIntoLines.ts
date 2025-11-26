import { SplitText } from 'gsap/SplitText';

type SplitMask = 'lines' | 'words' | 'chars';

type SplitOptions = {
  type?: SplitMask | SplitMask[];
  mask?: SplitMask;
  linesClass?: string;
};

export const splitTextIntoLines = (
  selector: string | Element | Element[] | NodeListOf<Element>,
  options: SplitOptions = {}
): ReturnType<typeof SplitText.create> => {
  if (!selector) {
    throw new Error('Selector is required for splitTextIntoLines');
  }

  const defaults = {
    type: (options.type ?? 'lines') as string,
    mask: options.mask ?? 'lines',
    linesClass: options.linesClass ?? 'line',
  };

  return SplitText.create(selector, defaults);
};
