import { useRef } from 'react';
import { Route, Routes } from 'react-router-dom';

import { AppWrapper } from './App.styles';
import { Home } from './components/pages/Home';
import { HeaderNavbar } from './components/ui';

export const App = () => {
  const navRef = useRef<HTMLElement>(null);

  return (
    <AppWrapper>
      <HeaderNavbar ref={navRef} />
      <Routes>
        <Route path='/' element={<Home navRef={navRef} />} />
      </Routes>
    </AppWrapper>
  );
};
