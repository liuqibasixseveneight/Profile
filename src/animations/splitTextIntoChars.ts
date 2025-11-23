import { SplitText } from 'gsap/SplitText';

type SplitMask = 'lines' | 'words' | 'chars';

type SplitOptions = {
  type?: SplitMask | SplitMask[];
  mask?: SplitMask;
  linesClass?: string;
  charsClass?: string;
};

export const splitTextIntoChars = (
  selector: string | Element | Element[] | NodeListOf<Element>,
  options: SplitOptions = {}
): ReturnType<typeof SplitText.create> => {
  if (!selector) {
    throw new Error('Selector is required for splitTextIntoChars');
  }

  const defaults = {
    type: (options.type ?? 'chars') as string,
    mask: options.mask ?? 'chars',
    charsClass: options.charsClass ?? 'char',
  };

  return SplitText.create(selector, defaults);
};
