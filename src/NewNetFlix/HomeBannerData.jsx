import { CCol, CRow } from "@coreui/react";
import './homebanner.scss';
import ButtonComponents from "./ButtonComponents";
import { useContext } from "react";
import { ContextNetlix } from "./NetflixContext";
import { BannerDataInfo } from "./BannerDataInfo";
const HomeBannerData = () => {
    const {input, setInput, language, handleInput} = useContext(ContextNetlix)
    return (
        <CRow>
             <CCol lg={12}>
                  <div className="banenr_info">
                       <h1>{BannerDataInfo[language].title}</h1>
                       <h6>{BannerDataInfo[language].subtitle}</h6>
                       <p>{BannerDataInfo[language].para}</p>
                       <div className="form_group2">
                           <input type="text" id="email" value={input} onChange={(e)=> setInput(e.target.value)} placeholder={BannerDataInfo[language].email} className="form_input2"/>
                           <label htmlFor="email" className="form_floting2">{BannerDataInfo[language].email}</label>
                           <ButtonComponents type="submit" onclick={handleInput} text={BannerDataInfo[language].btnText} className="py-[10px] px-[15px] font-bold capitalize" />
                       </div>
                  </div>
             </CCol>
        </CRow>
    )
}
export default HomeBannerData;