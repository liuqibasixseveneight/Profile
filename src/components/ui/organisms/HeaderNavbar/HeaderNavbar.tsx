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
          <AnimatedNavLink to='/' variant='logo'>
            J-LYTN
          </AnimatedNavLink>
        </HeaderNavbarLogo>

        <HeaderNavbarLinks>
          <AnimatedNavLink to='/'>Home</AnimatedNavLink>
          <AnimatedNavLink to='/'>About</AnimatedNavLink>
          <AnimatedNavLink to='/'>Projects</AnimatedNavLink>
          <AnimatedNavLink to='/'>Contact</AnimatedNavLink>
        </HeaderNavbarLinks>

        <HeaderNavbarCta>
          <AnimatedNavLink to='/'>Get in touch</AnimatedNavLink>
        </HeaderNavbarCta>
      </HeaderNavbarWrapper>
    );
  }
);
