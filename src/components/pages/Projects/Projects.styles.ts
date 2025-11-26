import styled from 'styled-components';

export const ProjectsWrapper = styled.div`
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

export const ProjectsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  max-width: 60rem;
  width: 100%;
`;

export const ProjectsTitle = styled.h1`
  color: var(--base-100);
  font-family: 'Geist Mono', monospace;
  font-size: 4rem;
  font-weight: 400;
  letter-spacing: -0.05rem;
  line-height: 1.1;
  text-transform: uppercase;
`;

export const ProjectsContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;


