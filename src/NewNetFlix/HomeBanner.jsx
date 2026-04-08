import { CCol, CContainer, CRow } from "@coreui/react";
import logo from '../assets/Logonetflix.png';
import './homebanner.scss';
import ButtonComponents from "./ButtonComponents";
import { useContext } from "react";
import { ContextNetlix } from "./NetflixContext";
import HomeBannerData from "./HomeBannerData";
import { BannerDataInfo } from "./BannerDataInfo";
const HomeBanner = () => {
    const { setLogIn, navigate, language, setLanguage} = useContext(ContextNetlix);
    return (
        <section id="banner">
            <CContainer>
                  <CRow>
                     <CCol lg={6} md={6} sm={12} xsm={12}>
                          <img src={logo} alt="" className="w-[180px]"/>
                     </CCol>
                     <CCol lg={6} md={6} sm={12} xsm={12} className="float-right">
                         <div className="text_info">
                             <select value={language} onChange={(e)=> setLanguage(e.target.value)} className="bg-white p-2 rounded-[5px shadow-md mr-3">
                                  <option value="en">English</option>
                                  <option value="hi">हिन्दी</option>
                             </select>
                             {/* sign in button */}
                             <ButtonComponents onclick={()=> {setLogIn(true); navigate("/")}} type="submit" text={BannerDataInfo[language].signIn} className="py-[8px] px-[15px] cursor-pointer" style={{marginLeft: "15px", borderRadius: "5px"}}/>
                         </div> 
                     </CCol>
                  </CRow>
                  {/* banner data info */}
                  <HomeBannerData/>
            </CContainer>
             {/* bg color */}
                   <div className="mainImg">
                  <div className="banner-before"></div>
                </div>
        </section>
    )
}
export default HomeBanner;