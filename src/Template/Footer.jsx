import { CContainer, CFooter, CLink } from "@coreui/react";
import { useEffect, useState } from "react";

const Footer = () => {
    const [isScroll, setIsScroll] = useState(null);
    const handleScroll = () =>{
          window.scrollTo({
            behavior: "smooth",
            top:0,
          })
    }
    const scrollToptoBottom = () => {
         if(document?.body?.scrollTop || document?.documentElement?.scrollTop > 100){
            setIsScroll(true)
         }else{
             setIsScroll(false)
         }
    }
    useEffect(()=>{
       window?.addEventListener("scroll", scrollToptoBottom);
       return () => window?.removeEventListener("scroll", scrollToptoBottom)
    },[])
    return (
        <footer id="footer" style={{background: "#222"}}>
            <CContainer>
                <CFooter style={{background: "#222", color: "#fff"}}>
                    <div>
                        <CLink href="https://coreui.io" style={{color: "orange"}}>CoreUI</CLink>
                        <span>&copy; 2025 creativeLabs.</span>
                    </div>
                    <div>
                        <span>Powered by</span>
                        <CLink href="https://coreui.io" style={{color: "orange"}}>CoreUI</CLink>
                    </div>
                </CFooter>
            </CContainer>
            <div>
                {isScroll && (
                      <button onClick={handleScroll} className="fixed bottom-[45px] right-[45px] w-[45px] h-[45px] z-50 bg-orange-800 text-white" style={{borderRadius: "5px"}}><i className="bi bi-arrow-up"/></button>
                )}
            </div>
        </footer>
    )
}
export default Footer;