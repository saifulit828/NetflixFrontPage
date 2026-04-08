import { Route, Routes, useLocation } from "react-router-dom";
import NetflixContext from "./NetflixContext";
import NetflixLogIn from "./NetflixLogIn";
import NetflixHome from "./NetflixHome";
import { useEffect } from "react";
import bannerimg from '../assets/banner.jpg';
const NetflixApp = () => {
    const location = useLocation();
    useEffect(()=>{
        if(location.pathname === "/"){
             document.body.style.background = `url(${bannerimg})`;
             document.body.style.backgroundRepeat = "no-repeat";
             document.body.style.backgroundPosition = "center center"
        }else {
             document.body.style.background = "inherit"
        }
        return () => document.body.style.background = "inherit"
    },[location])
    return (
         <NetflixContext>
              <Routes>
                  <Route path="/" element={<NetflixLogIn/>}/>
                  <Route path="/home" element={<NetflixHome/>}/>
              </Routes> 
         </NetflixContext>
    )
}
export default NetflixApp;