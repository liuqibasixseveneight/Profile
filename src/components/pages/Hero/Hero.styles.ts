import styled from 'styled-components';

export const HeroWrapper = styled.section`
  height: 100svh;
  overflow: hidden;
  position: relative;
  width: 100%;
  will-change: transform;
`;

export const HeroImage = styled.div`
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  width: 100%;
  will-change: transform;
`;

export const HeroContent = styled.div`
  bottom: 5rem;
  display: flex;
  flex-direction: column;
  left: 50%;
  position: absolute;
  transform: translateX(-50%);
  will-change: transform;
`;

