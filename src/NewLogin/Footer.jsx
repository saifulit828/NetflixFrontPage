import { useEffect, useState } from "react";
import BottomFooter from "./BottomFooter";
import TopFooter from "./TopFooter";

const Footer = () => {
    const [isScroll, setIsScroll] = useState(false);
    const handleScroll = () => {
        window.scrollTo({
            top:0,
            behavior: "smooth"
        })
    }
    const scrollToptoBottom = () => {
        if(document?.body?.scrollTop || document?.documentElement?.scrollTop > 150){
            setIsScroll(true)
        }else{
            setIsScroll(false)
        }
    }
    useEffect(()=>{
        window.addEventListener('scroll', scrollToptoBottom);
        return () => window.removeEventListener("scroll", scrollToptoBottom)
    },[])
    return (
        <footer id="footer">
           <TopFooter/>
           <BottomFooter/>
           {/* scroll top to bottom */}
           <div>
            {isScroll && (
                <button onClick={handleScroll} className="fixed bottom-[45px] right-[45px] cursor-pointer z-50 bg-red-700 text-white w-[50px] h-[50px]"><i className="bi bi-arrow-up"/></button>
            )}
           </div>
        </footer>
    )
}
export default Footer;