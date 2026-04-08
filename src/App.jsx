import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import { useEffect } from 'react';

import bgimg from './assets/banner.jpg';

// Pages
import { SingIn } from './SignUpComponents/SignIn';
import { SignUp } from './SignUpComponents/SignUp';
import Home from './Components/Home'; // or adjust if needed

function App() {
  const location = useLocation();

  useEffect(() => {
    if (
      location.pathname === '/' ||
      location.pathname === '/sign-up' ||
      location.pathname === '/sign-in'
    ) {
      document.body.style.background = `url(${bgimg})`;
      document.body.style.backgroundRepeat = 'no-repeat';
      document.body.style.backgroundSize = 'cover';
    } else {
      document.body.style.background = 'none';
    }

    return () => {
      document.body.style.background = 'none';
    };
  }, [location]);

  return (
    <>
      <Routes>
        <Route path='/' element={<SingIn />} />
        <Route path='/sign-in' element={<SingIn />} />
        <Route path='/sign-up' element={<SignUp />} />
        <Route path='/home' element={<Home />} />
      </Routes>
    </>
  );
}

export default App;