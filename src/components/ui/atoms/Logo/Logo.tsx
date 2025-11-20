import type { LogoProps } from './types';
import { LogoWrapper, StyledLogoLink } from './Logo.styles';

export const Logo = ({ children = 'J-LYTN', to = '/' }: LogoProps) => {
  return (
    <LogoWrapper>
      <StyledLogoLink to={to}>{children}</StyledLogoLink>
    </LogoWrapper>
  );
};
