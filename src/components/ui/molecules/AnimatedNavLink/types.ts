import type { AnchorHTMLAttributes, ReactNode } from 'react';

export type AnimatedNavLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

