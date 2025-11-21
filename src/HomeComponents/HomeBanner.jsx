import { CRow,CContainer, CCol } from "@coreui/react";
import logo from '../assets/Logonetflix.png';
import ButtonComponents from "./ButtonComponents";
import { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { Link, useNavigate } from "react-router-dom";
import './homebanner.scss';
const HomeBanner = () => {
    const {setIsLogin, email, setEmail, handleSubmit, language, setLanguage} = useContext(AuthContext);
    const navigate = useNavigate();
    const content = {
         en: {
            title: "Unlimited movies, TV shows and more",
            subtitle: "Starts at ₹149. Cancel at any time.",
            description: "Ready to watch? Enter your email to create or restart your membership.",
            buttonText: "Get Started",
            signIn: "Sign In",
            placeholder: "Email Address",
            languageLabel: "English"
        },
        hi: {
            title: "असीमित फिल्में, टीवी शो और अधिक",
            subtitle: "₹149 से शुरू। किसी भी समय रद्द करें।",
            description: "देखने के लिए तैयार? अपनी सदस्यता बनाने या पुनः शुरू करने के लिए अपना ईमेल दर्ज करें।",
            buttonText: "शुरू करें",
            signIn: "साइन इन करें",
            placeholder: "शुरू करें",
            languageLabel: "हिन्दी"
        }
    }
    return (
        <section id="homebanner">
            <CContainer>
                 <CRow>
                    <CCol lg={6}>
                         <div className="relative z-50">
                            <Link to="/"><img src={logo} alt="" className="w-[150px] h-auto object-contain"/></Link>
                         </div>
                    </CCol>
                    <CCol lg={6}>
                         <div className="flex justify-end gap-3 relative z-50">
                            <select value={language} onChange={(e)=> setLanguage(e.target.value)} className="bg-white text-black border py-[6px] px-[12px] outline-0 cursor-pointer" style={{borderRadius: "5px"}}>
                                 <option value="en">English</option>
                                 <option value="hi">हिन्दी</option>
                            </select>
                            <ButtonComponents handleClick={()=> {setIsLogin(true); navigate("/")}} text={content[language].signIn} className="bg-red-700 rounded-[5px]" style={{borderRadius: "5px", boxShadow: "0 0 10px rgba(0,0,0,0.2)"}}/>
                         </div>
                    </CCol>
                 </CRow>
                 {/* banner content */}
                 <CRow>
                     <CCol lg={12}>
                          <div className="flex flex-col justify-center mt-[150px] mb-[100px] items-center relative z-50" style={{alignItems: "center"}}>
                               <h1 className="text-[56px] w-[45%] text-center mx-auto font-black text-white" style={{fontSize: "56px"}}>{content[language].title}</h1> 
                               <h5 className="font-black text-white mt-[10px]" style={{fontSize: "24px"}}>{content[language].subtitle}</h5>
                               <form onSubmit={handleSubmit} className="md:w-[60%] w-full mx-auto">
                                   <label className="text-center w-full mt-[10px] text-white">{content[language].description}</label>
                                   <div className="flex gap-2 w-full" style={{marginTop: "15px"}}>
                                    <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} placeholder={content[language].placeholder} className="outline-0 border border-gray-500 text-gray-400 py-[10px] pl-[10px] md:w-[70%] w-[60%]" style={{borderRadius: "5px"}}/>
                                   <ButtonComponents type="submit" text={content[language].buttonText} className="bg-red-700 w-[40%] text-white py-[5px] px-[25px]" style={{borderRadius: "5px !important"}}/>
                                   </div>
                               </form>
                          </div>
                     </CCol>
                 </CRow>
            </CContainer>
            {/* border color */}
            <div className="mainImg">
                  <div className="banner-before"></div>
            </div>
        </section>
    )
}
export default HomeBanner;  