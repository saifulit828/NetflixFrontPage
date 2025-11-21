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
    </>
  )
}

export default App
