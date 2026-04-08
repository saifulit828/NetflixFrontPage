import { CCol, CContainer, CRow } from "@coreui/react";
import banner from '../assets/banner2.jpg';
import ButtonComponents from "./ButtonComponents";
import '../App.css';
const HomeBanner = () => {
    return (
        <section id="about" style={{background: `url(${banner})`, backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundSize: "cover",padding: "180px 0"}}>
             <CContainer>
                   <CRow>
                       <CCol lg={12}>
                           <div className="banner-info text-center w-[65%] mx-auto text-white">
                               <h1 className="text-7xl font-bold capitalize">NetFlix Movie and Series Side</h1>
                               <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe animi quo accusantium. Velit facere minus pariatur tempore ad aliquam qui voluptatibus, cumque asperiores? Accusantium, saepe.
                               </p>
                               <div className="flex gap-3 justify-center items-center" style={{alignItems: "center"}}>
                                   <ButtonComponents to="/" className="bg-orange-700 bannerBtn" style={{borderRadius: "5px"}}/>
                                   <button className="aboutBtn">About Us</button>
                               </div>
                           </div>
                       </CCol>
                   </CRow>
             </CContainer>
        </section> 
    )
}
export default HomeBanner;