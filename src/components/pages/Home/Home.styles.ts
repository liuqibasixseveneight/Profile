import styled from 'styled-components';

export const HomeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
  width: 100%;
`;

export const HomeImage = styled.img`
  height: 100%;
  left: 0;
  min-height: 100vh;
  position: absolute;
  top: 0;
  width: 100%;
`;

export const HomeTitleWrapper = styled.div`
  align-items: center;
  display: flex;
  height: 50%;
  justify-content: center;
  margin: 0 auto;
  padding: 4rem;
  pointer-events: none;
  position: relative;
  width: 80%;
  z-index: 1;
`;

export const HomeTitle = styled.h1`
  color: #fff;
  font-size: 18rem;
  z-index: 1;
`;

export const HomeTitleIcon = styled.div<{
  $position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}>`
  color: #fff;
  font-size: 8rem;
  line-height: 1;
  position: absolute;
  ${({ $position }) => {
    switch ($position) {
      case 'top-left':
        return 'left: 0; top: 0; transform: translate(-50%, -50%);';
      case 'top-right':
        return 'right: 0; top: 0; transform: translate(50%, -50%);';
      case 'bottom-left':
        return 'left: 0; bottom: 0; transform: translate(-50%, 50%);';
      case 'bottom-right':
        return 'right: 0; bottom: 0; transform: translate(50%, 50%);';
    }
  }}
`;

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