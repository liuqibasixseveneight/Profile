import { useEffect, useRef } from 'react';
import { Route, Routes } from 'react-router-dom';
import Lenis from 'lenis';

import { AppWrapper } from './App.styles';
import { Home } from './components/pages';
import { HeaderNavbar } from './components/ui';

export const App = () => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    const animate = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <AppWrapper>
      <HeaderNavbar ref={navRef} />
      <Routes>
        <Route path='/' element={<Home navRef={navRef} />} />
      </Routes>
    </AppWrapper>
  );
};
