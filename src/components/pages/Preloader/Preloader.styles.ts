import styled from 'styled-components';

export const PreloaderWrapper = styled.div`
  align-items: center;
  background-color: var(--base-400);
  clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
  color: #fff;
  display: flex;
  height: 100svh;
  left: 0;
  overflow: hidden;
  padding: 2rem;
  position: fixed;
  top: 0;
  width: 100%;
  will-change: clip-path;
  z-index: 200;

  @media (max-width: 1000px) {
    flex-direction: column;
  }
`;

export const PreloaderRevealer = styled.div`
  aspect-ratio: 1;
  background-blend-mode: lighten, screen, screen, screen, screen, screen, screen,
    screen, screen;
  background-color: var(--base-200);
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%) scale(0);
  width: 100%;
  will-change: transform;
  z-index: 2;

  @media (max-width: 1000px) {
    width: 300%;
  }
`;

export const PreloaderCopy = styled.div`
  color: #fff;
  display: flex;
  flex: 1;

  & p {
    color: #fff;
    width: 75%;
  }

  & .line {
    color: #fff;
  }

  @media (max-width: 1000px) {
    flex-direction: column;

    & p {
      width: 100%;
    }
  }
`;

export const PreloaderCopyCol = styled.div`
  display: flex;
  flex: 1;

  @media (max-width: 1000px) {
    align-items: center;
  }
`;

export const PreloaderCounter = styled.div`
  color: #fff;
  display: flex;
  flex: 1;
  justify-content: flex-end;

  & p {
    color: #fff;
  }

  & .line {
    color: #fff;
  }

  @media (max-width: 1000px) {
    align-items: center;
  }
`;
