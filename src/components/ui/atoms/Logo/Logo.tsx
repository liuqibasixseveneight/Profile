import { AnimatedNavLink } from '../../molecules';

import type { LogoProps } from './types';
import { LogoWrapper } from './Logo.styles';

export const Logo = ({ children = 'J-LYTN', to = '/' }: LogoProps) => {
  return (
    <LogoWrapper>
      <AnimatedNavLink to={to} variant='logo'>
        {children}
      </AnimatedNavLink>
    </LogoWrapper>
  );
};

