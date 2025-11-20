import styled from 'styled-components';

export const HeaderNavbarWrapper = styled.nav`
  display: flex;
  gap: 2rem;
  padding: 2rem;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  will-change: transform;
  z-index: 1;
`;

export const HeaderNavbarLogo = styled.div`
  display: flex;
  flex: 1;
`;

export const HeaderNavbarLinks = styled.div`
  align-items: center;
  display: flex;
  flex: 2;
  gap: 0.5rem;
  justify-content: center;

  @media (max-width: 1000px) {
    display: none;
  }
`;

export const HeaderNavbarCta = styled.div`
  display: flex;
  flex: 1;
  justify-content: flex-end;
`;
