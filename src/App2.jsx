import { Route, Routes, useLocation } from "react-router-dom"
import Login2 from "./Components/Login2";
import { useEffect } from "react";
import bannerImg from './assets/banner.jpg';
import Home2 from "./HomeComponents/Home2";
import './HomeComponents/homeresponsive.css';
export const App2 = () => {
    const location = useLocation();

     useEffect(()=>{
         if(location.pathname === '/'){
             document.body.style.background = `url(${bannerImg})`
             document.body.style.backgroundRepeat = "no-repeat"
             document.body.style.backgroundSize = "cover" 
         }else{
            document.body.style.background = "none"
         }
         return () => document.body.style.background = "none"
     },[location])
    return (
        <Routes>
             <Route path="/" element={<Login2/>}/>
             <Route path="/home" element={<Home2/>}/>
        </Routes>
    )
}