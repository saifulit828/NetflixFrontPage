import { Routes, Route, useLocation } from "react-router-dom";
import LogIn from './LogIn'
import LogInProvider from "./LogInProvider";
import { useEffect } from "react";
import bgBanner from '../assets/banner.jpg';
import Home from "./Home";
export const LogInApp = () => {
    const location = useLocation();
    useEffect(()=>{
         if(location.pathname === "/"){
              document.body.style.background = `url(${bgBanner})`,
              document.body.style.backgroundRepeat = "no-repeat",
              document.body.style.backgroundSize  = "cover"
         }else{
              document.body.style.background = "none"
         }
        return () => document.body.style.background = 'none'
    },[location])
    return (
         <LogInProvider>
             <Routes>
                  <Route path="/" element={<LogIn/>}/>
                  <Route path="/home" element={<Home/>}/>
             </Routes>
         </LogInProvider>
    )
}