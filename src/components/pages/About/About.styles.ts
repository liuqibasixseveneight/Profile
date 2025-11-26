import styled from 'styled-components';

export const AboutWrapper = styled.div`
  align-items: center;
  background: var(--base-400);
  display: flex;
  height: auto;
  min-height: 100vh;
  justify-content: center;
  padding: 8rem 2rem;
  position: relative;
  width: 100%;
  z-index: 2;
`;

export const AboutContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  max-width: 60rem;
  width: 100%;
`;

export const AboutTitle = styled.h1`
  color: var(--base-100);
  font-family: 'Stack Sans Headline', sans-serif;
  font-size: 4rem;
  font-weight: 500;
  letter-spacing: 0.2rem;
  line-height: 1.1;
  text-transform: uppercase;
`;

export const AboutContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const AboutParagraph = styled.p`
  color: var(--base-200);
  font-family: 'Geist Mono', monospace;
  font-size: 1rem;
  font-weight: 400;
  letter-spacing: -0.01rem;
  line-height: 1.6;
  max-width: 40rem;
  text-transform: uppercase;
`;
