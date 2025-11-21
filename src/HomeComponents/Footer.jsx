import { CContainer } from "@coreui/react";
import BottomFooter from "./BottomFooter";
import TopFooter from "./TopFooter";
import './homebanner.scss';
import { useEffect, useState } from "react";
const Footer = () => {
    const [isScroll, setIsScroll] = useState(null);
    // scroll
    const ScrollToptoBottom = () => {
         scrollTo({
            top: 0,
            behavior: "smooth"
         })
    }
    const ScrollBottom = () => {
        if(document?.body?.scrollTop || document?.documentElement?.scrollTop > 150){
             setIsScroll(true)
        }else{
            setIsScroll(false)
        }
    }
    useEffect(()=>{
        window.addEventListener("scroll", ScrollBottom);
        return () => window.removeEventListener("scroll", ScrollBottom)
    },[])
    return (
        <footer id="footer">
            <CContainer>
             <TopFooter/>
              <BottomFooter/>
            </CContainer>
            {/* scroll */}
            <div>
                {isScroll && (
                    <button onClick={ScrollToptoBottom} className="text-white animate-bounce fixed cursor-pointer bottom-[35px] right-[35px] z-50 bg-red-700 w-[40px] h-[40px] rounded-[5px]" style={{borderRadius: "5px"}}> <span className="animate-bounce">
                       <i className="animate-bounce bi bi-arrow-up"/>
                    </span>
                    </button>
                )}
            </div>
        </footer>
    )
}
export default Footer;