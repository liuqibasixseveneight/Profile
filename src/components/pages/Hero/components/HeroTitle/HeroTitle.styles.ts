import styled from 'styled-components';

export const HeroTitleWrapper = styled.div`
  color: #fff;
  font-family: 'Stack Sans Headline', sans-serif;
  font-size: 20vw;
  font-weight: 800;
  letter-spacing: 2vw;
  mix-blend-mode: difference;
  position: absolute;
  top: 50%;
  left: 50%;
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  white-space: nowrap;
  z-index: 2;

  @media (max-width: 1200px) {
    font-size: 18vw;
    letter-spacing: 1.5vw;
  }

  @media (max-width: 768px) {
    font-size: 15vw;
    letter-spacing: 1vw;
  }

  @media (max-width: 480px) {
    font-size: 12vw;
    letter-spacing: 0.5vw;
  }
`;
