import { lazy, Suspense, useRef } from 'react';
import { Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';

import { AppWrapper } from './App.styles';
import { HeaderNavbar } from './components/ui';
import { Preloader } from './components/pages';
import { createLenis } from './utils/lenis';
import { registerGSAPPlugins } from './utils/gsap';

const Home = lazy(() =>
  import('./components/pages/Home').then((m) => ({ default: m.Home }))
);

registerGSAPPlugins();

export const App = () => {
  const navRef = useRef<HTMLElement>(null);
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const preloaderCopyRef = useRef<HTMLDivElement | null>(null);
  const preloaderCounterRef = useRef<HTMLDivElement | null>(null);
  const preloaderRevealerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const lenis = createLenis();

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <AppWrapper>
      <Preloader
        ref={preloaderRef}
        preloaderCopyRef={preloaderCopyRef}
        preloaderCounterRef={preloaderCounterRef}
        preloaderRevealerRef={preloaderRevealerRef}
      />
      <HeaderNavbar ref={navRef} />
      <Suspense fallback={null}>
        <Routes>
          <Route
            path='/'
            element={
              <Home
                navRef={navRef}
                preloaderRef={preloaderRef}
                preloaderCopyRef={preloaderCopyRef}
                preloaderCounterRef={preloaderCounterRef}
                preloaderRevealerRef={preloaderRevealerRef}
              />
            }
          />
        </Routes>
      </Suspense>
    </AppWrapper>
  );
};
