import styled from 'styled-components';

export const HeroWrapper = styled.section`
  position: relative;
  width: 100%;
`;

export const HeroImage = styled.div`
  height: 100svh;
  left: 0;
  position: fixed;
  top: 0;
  width: 100%;
  will-change: transform;
  z-index: -1;

  & img {
    height: 100%;
    object-fit: cover;
    width: 100%;
  }
`;

export const HeroContent = styled.div`
  bottom: 5rem;
  display: flex;
  flex-direction: column;
  left: 50%;
  position: fixed;
  transform: translateX(-50%);
  will-change: transform;
  z-index: 1;
`;
