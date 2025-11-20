import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

export const LogoWrapper = styled.div`
  display: flex;
  flex: 1;
`;

export const StyledLogoLink = styled(NavLink)`
  align-items: center;
  color: var(--base-100);
  display: flex;
  font-family: 'Stack Sans Headline', sans-serif;
  font-size: 2rem;
  font-weight: 300;
  justify-content: center;
  letter-spacing: 0.5rem;
  line-height: 1;
  padding: 0.2rem 0.5rem;
  text-align: center;
  text-decoration: none;
`;
