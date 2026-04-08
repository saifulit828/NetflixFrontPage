import { CContainer } from "@coreui/react";
import { useContext } from "react";
import { LogInContext } from "./LogInProvider";
import { FooterInfo, menuText } from "./FooterInfo";
import { Link } from "react-router-dom";

const BottomFooter = () => {
    const { language2, setLanguage2,navigate} = useContext(LogInContext)
    return (
        <div>
            <CContainer>
                <h4 className="text-white font-bold" style={{ fontSize: '18px' }}>{FooterInfo[language2].question} <span>{FooterInfo[language2].call}</span> <Link className="text-white" to={FooterInfo[language2].phone[0].to}>{FooterInfo[language2].phone[0].text}</Link> </h4>
                <div className="grid grid-cols-4 gap-6 mt-5">
                    {menuText[language2].map((item, index) => (
                        <div key={index}>
                            <h5 className="text-white font-semibold mb-2">{item.title}</h5>
                            <ul className="space-y-1 mx-0 px-0">
                                {item.menuLink.map((menu, i) => (
                                    <li key={i}>
                                        <Link className="hover:underline text-white" to={menu.to}>
                                            {menu.text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                   {/* select */}
                   <select onChange={(e)=> setLanguage2(e.target.value)} value={language2} className="border outline-0 text-white mt-4 py-[5px] px-[15px]" style={{borderRadius: "5px"}}>
                       <option value="en" className="text-black">English</option>
                       <option value="hi" className="text-black">हिन्दी</option>
                   </select>
                     <p onClick={()=> {navigate("/")}} className="py-[25px] cursor-pointer text-white" style={{fontSize: "22px"}}>{FooterInfo[language2].netText}</p>
            </CContainer>
        </div>
    )
}
export default BottomFooter;