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
  font-size: 1rem;
  font-weight: 500;
  justify-content: center;
  letter-spacing: 0.4rem;
  line-height: 1;
  padding: 0.2rem 0;
  /* text-align: center; */
  text-decoration: none;
`;
