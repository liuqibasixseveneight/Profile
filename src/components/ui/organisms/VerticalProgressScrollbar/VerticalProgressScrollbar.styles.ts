import styled from 'styled-components';

export const ScrollbarTrack = styled.div`
  align-items: center;
  background-color: rgba(255, 255, 255, 0.15);
  display: flex;
  flex-direction: column;
  height: 200px;
  justify-content: space-between;
  overflow: visible;
  pointer-events: none;
  position: fixed;
  right: 2rem;
  top: 50%;
  transform: translateY(-50%);
  width: 2px;
  z-index: 1000;
`;

export const ScrollbarThumb = styled.div`
  background-color: rgba(255, 255, 255, 0.9);
  height: 100%;
  position: absolute;
  top: 0;
  transform-origin: top;
  width: 100%;
  z-index: 1;
`;

export const ScrollbarIncrement = styled.div`
  background-color: rgba(255, 255, 255, 0.5);
  height: 1px;
  position: absolute;
  transform-origin: center;
  width: 100%;
`;

export const ScrollbarMarker = styled.div`
  align-items: center;
  display: flex;
  height: 10px;
  justify-content: center;
  left: 50%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transform: translate(-50%, -50%);
  transform-origin: center;
  width: 10px;
  z-index: 10;
`;

export const ScrollbarMarkerDot = styled.div`
  background-color: var(--highlight);
  box-shadow: 0 0 8px rgba(0, 255, 136, 0.5);
  height: 8px;
  width: 8px;
`;

export const ScrollbarContent = styled.div`
  height: 100%;
  position: relative;
  width: 100%;
`;

