import type { ReactNode } from 'react';
import type { NavLinkProps } from 'react-router-dom';

export type AnimatedNavLinkVariant = 'default' | 'logo' | 'cta';

export type AnimatedNavLinkProps = Omit<NavLinkProps, 'children'> & {
  children: ReactNode;
  variant?: AnimatedNavLinkVariant;
};

