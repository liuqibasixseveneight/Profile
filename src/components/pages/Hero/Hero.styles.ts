import styled from 'styled-components';

export const HeroWrapper = styled.section`
  height: 100svh;
  overflow: hidden;
  position: relative;
  width: 100%;
  will-change: transform;
`;

export const HeroImage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  will-change: transform;
`;

export const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  bottom: 5rem;
  left: 50%;
  transform: translateX(-50%);
  will-change: transform;
`;

