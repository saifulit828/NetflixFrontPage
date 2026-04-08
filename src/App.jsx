<<<<<<< HEAD
import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
// import Login from './Components/Login';
import bg from './assets/banner.jpg';
import { useEffect } from 'react';
import Home from './Components/Home';
import { LoginCopy } from './Components/LoginCopy';

function App() {
const location = useLocation();
useEffect(()=>{
    if(location.pathname === '/' || location.pathname === '/sign-up' || location.pathname === '/sign-in'){
      document.body.style.background = `url(${bg})`
      document.body.style.backgroundRepeat =  "no-repeat"
      document.body.style.backgroundSize =  "cover"
    }else{
       document.body.style.background =  "none"
    }
    return () => document.body.style.background = "none"
},[location])
  return (
    <>
       <Routes>
           {/* <Route path='/' element={<Login/>}/> */}
           <Route path='/' element={<LoginCopy/>}/>
           <Route path='/home' element={<Home/>}/>
       </Routes>
=======
import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import { SingIn } from './SignUpComponents/SignIn';
import { SignUp } from './SignUpComponents/SignUp';
import bgimg from './assets/banner.jpg'
import { useEffect } from 'react';
import { Home } from './HomeCoponents/Home';

function App() {
  const location = useLocation();
  useEffect(()=>{
    if(location.pathname === '/' || location.pathname === '/sign-up' || location.pathname === '/sign-in'){
      document.body.style.background = `url(${bgimg}) no-repeat`
    }else {
      document.body.style.background = 'none'
    }
    return () => document.body.style.background = "none"
  },[location])
  return (
    <>
          <Routes>
             <Route path='/' element={<SingIn/>}/>
             <Route path='/sign-in' element={<SingIn/>}/>
             <Route path='/sign-up' element={<SignUp/>}/>
             <Route path='/home' element={<Home/>}/>
          </Routes> 
>>>>>>> 7fb16689e09b0bd3312f9e84ace0845722992a6f
    </>
  )
}

<<<<<<< HEAD
export default App
=======
export default App;
>>>>>>> 7fb16689e09b0bd3312f9e84ace0845722992a6f
