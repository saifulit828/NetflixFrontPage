import { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { contentText, menuText } from "./FooterContent";
import { Link } from "react-router-dom";
import { CCol, CRow } from "@coreui/react";

const BottomFooter = () => {
    const {language, setLanguage} = useContext(AuthContext);
    return (
        <div>
            <p className="text-white">{contentText[language].question} <Link className="text-white" style={{textDecoration: "none"}} to={contentText[language].phoneLink[0].to}>{contentText[language].phoneLink[0].phone}</Link></p>
            <CRow>
                 {menuText[language].map((item, index)=>(
                    <CCol key={index} lg={3} md={4} sm={6}>
                          <div>
                              <h5 className="text-white pb-[10px]" style={{fontSize: "20px"}}>{item.title}</h5>
                              <ul className="m-0 p-0">
                                 {item.menuText.map((menu, idx)=>(
                                    <li key={idx} className="m-0 p-0" style={{paddingBottom: "5px"}}>
                                        <p className="m-0 p-0 text-gray-400" style={{textDecoration: "underline", marginBottom: "10px"}}>{menu.text}</p>
                                    </li>
                                 ))}
                              </ul>
                          </div>
                          {/* select */}
                    </CCol>
                 ))}
            </CRow>
            {/* seelct */}
            <CRow className="pt-[25px]">
                 <CCol lg={12}>
                      <select className="border outline-0 cursor-pointer bg-white text-black py-[5px] px-[10px]" style={{borderRadius: "5px"}} value={language} onChange={(e)=> setLanguage(e.target.value)}>
                             <option value="en">English</option>   
                             <option value="hi">हिन्दी</option>
                          </select> 
                        <p className="text-white" style={{marginTop: "25px"}}><strong>{contentText[language].location}</strong></p>
                 </CCol>
            </CRow>
        </div>
    )
}
export default BottomFooter;