import { useContext } from "react";
import { FooterLastDataInfo, FooterLinksInfo, FooterMenusInfo } from "./FooterInfo";
import { ContextNetlix } from "./NetflixContext";
import { Link } from "react-router-dom";
import { CCol, CRow } from "@coreui/react";

const BottomFoorter = () => {
    const {language, setLanguage } = useContext(ContextNetlix);
    return (
        <div>
            {FooterLinksInfo.map((item, index)=>{
            const data = item[language];
            return(
                <div key={index} className="mt-3">
                    <h3>{data.CallLinks.map((item, i)=>(
                        <Link key={i} to={item.link}>{item.text}</Link>
                    ))}</h3>
                </div>
            )
           })}
           {/* footer menu content */}
             <CRow>
                  {FooterMenusInfo.map((item, index)=>{
                     const data = item[language];
                     return(
                         <CCol lg={3} md={4} sm={6} xsm={12} key={index}>
                            <div className="mt-4">
                                <h4>{data.title}</h4>
                                <ul className="m-0 p-0">
                                    {data.menus.map((item, i)=>(
                                        <li key={i}>
                                             <Link to={item.link}>{item.text}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                       </CCol>
                     )
                  })}
             </CRow>
             {/* select  */}
             <select value={language} onChange={(e)=> setLanguage(e.target.value)} className="bg-white w-[10%] mt-3 text-black p-2 rounded-[5px] shadow-lg outline-0">
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
             </select>
             <p className="mt-4 text-white">{FooterLastDataInfo[language]?.title}</p>
        </div>
    )
}
export default BottomFoorter;