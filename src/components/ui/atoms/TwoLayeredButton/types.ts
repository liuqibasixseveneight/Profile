import type { AnchorHTMLAttributes, ReactNode } from 'react';

export type TwoLayeredButtonProps = {
  brandName?: ReactNode;
  buttonText?: ReactNode;
  href?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>;

