import { lazy, Suspense, useRef } from 'react';
import { Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';

import { AppWrapper } from './App.styles';
import { HeaderNavbar } from './components/ui';
import { createLenis } from './utils/lenis';
import { registerGSAPPlugins } from './utils/gsap';

const Home = lazy(() => import('./components/pages/Home').then((m) => ({ default: m.Home })));

registerGSAPPlugins();

export const App = () => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const lenis = createLenis();

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <AppWrapper>
      <HeaderNavbar ref={navRef} />
      <Suspense fallback={null}>
        <Routes>
          <Route path='/' element={<Home navRef={navRef} />} />
        </Routes>
      </Suspense>
    </AppWrapper>
  );
};
