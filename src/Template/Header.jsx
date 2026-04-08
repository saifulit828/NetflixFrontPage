import React, { useEffect, useState } from 'react'
import {
  CCollapse,
  CContainer,
  CNavbar,
  CNavbarBrand,
  CNavbarNav,
  CNavbarToggler,
  CNavItem,
} from '@coreui/react'
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/Logonetflix.png';
export const Header = () => {
  const [visible, setVisible] = useState(false);
  const [nav, setNav] = useState(false);
  const navigate = useNavigate();
  const menuText = [
       {
         links:[
             {text: "Home", url: "/"}
         ],
         sectionId : "header"
       },
         {
         links:[
             {text: "About Us", url: "/about"}
         ],
         sectionId : "about"
       },
         {
         links:[
             {text: "Menu", url: "/menu"}
         ],
         sectionId : "menu"
       },
         {
         links:[
             {text: "Gallery", url: "/gallery"}
         ],
         sectionId : "gallery"
       },
         {
         links:[
             {text: "Contact Us", url: "/contact"}
         ],
         sectionId : "footer"
       }
  ]
  const handleScroll = (e, sectionId) => {
     e.preventDefault();
     setVisible(false);
     if(window?.location?.pathname !== "/"){
          navigate("/");
          setTimeout(()=>{
              const section = document?.getElementById(sectionId);
              if(section){
                  section.scrollIntoView({behavior: "smooth", block: "start"})
              }
          },100)
     }else{
        const section = document?.getElementById(sectionId);
        if(section){
            section.scrollIntoView({behavior: "smooth", block: "start"})
        }
     }
  }
  const scrollHeader = () => {
      if(document?.body?.scrollTop || document?.documentElement?.scrollTop > 100){
          setNav(true)
      }else{
         setNav(false)
      }
  }
  useEffect(()=>{
     window.addEventListener("scroll", scrollHeader);
     return () => window.removeEventListener("scroll", scrollHeader)
  },[])
  return (
    <header id="header" style={{background: "#222"}}>
       <CNavbar expand="lg" className={`${nav ? "stickyHeader" : ""}`}>
      <CContainer>
        <CNavbarBrand href="#">
            <img src={logo} alt="" className='w-[180px]'/>
        </CNavbarBrand>
        <CNavbarToggler onClick={() => setVisible(!visible)} />
        <CCollapse className="navbar-collapse" visible={visible}>
          <CNavbarNav className="ms-auto">
            {menuText.map((menu, index)=>(
            <CNavItem key={index}>
                {menu.links.map((link, idx)=>(
                     <NavLink onClick={(e) => handleScroll(e, menu.sectionId)} to={link.url} key={idx} className={({isActive})=> isActive ? "nav-link active" : "nav-link"}>
                      {link.text}
                   </NavLink> 
                ))}
            </CNavItem>
            ))}
          </CNavbarNav>
        </CCollapse>
      </CContainer>
    </CNavbar>
    </header>
  )
}
