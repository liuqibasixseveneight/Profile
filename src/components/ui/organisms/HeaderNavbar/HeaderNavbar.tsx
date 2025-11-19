import { forwardRef } from 'react';

import type { HeaderNavbarProps } from './types';
import { AnimatedNavLink } from '../../molecules';
import {
  HeaderNavbarCta,
  HeaderNavbarLinks,
  HeaderNavbarLogo,
  HeaderNavbarWrapper,
} from './HeaderNavbar.style';

export const HeaderNavbar = forwardRef<HTMLElement, HeaderNavbarProps>(
  ({}, ref) => {
    return (
      <HeaderNavbarWrapper ref={ref}>
        <HeaderNavbarLogo>
          <AnimatedNavLink href='/'>J-LYTN</AnimatedNavLink>
        </HeaderNavbarLogo>

        <HeaderNavbarLinks>
          <AnimatedNavLink href='/'>Home</AnimatedNavLink>
          <AnimatedNavLink href='/'>About</AnimatedNavLink>
          <AnimatedNavLink href='/'>Projects</AnimatedNavLink>
          <AnimatedNavLink href='/'>Contact</AnimatedNavLink>
        </HeaderNavbarLinks>

        <HeaderNavbarCta>
          <AnimatedNavLink href='/'>Get in touch</AnimatedNavLink>
        </HeaderNavbarCta>
      </HeaderNavbarWrapper>
    );
  }
);
