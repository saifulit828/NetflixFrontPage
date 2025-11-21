import { CCol, CContainer, CRow, CFormSelect } from "@coreui/react";
import './Footer.scss';
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { contentText, menuText } from "./FooterComponent";

export const Footer = () => {
    const [language, setLanguage] = useState("en");
    const [email, setEmail] = useState("");
    const [isScroll, setIsScroll] = useState(false)
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Your Mail Submited:", email);
        setEmail("")
    }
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
        return () => window.removeEventListener('scroll', scrollToptoBottom)
    },[isScroll])
    return (
        <footer className="footer pt-[50px]">
            <CContainer>
                <div className="flex justify-center mx-auto flex-col mt-[40px]">
                    <h2>{contentText[language].text}</h2>
                    <div className="w-full flex justify-center">
                        <input
                            type="text"
                            placeholder={contentText[language].mailText} value={email} onChange={(e)=> setEmail(e.target.value)}
                            className="outline-0 border border-[rgba(255,255,255,.6)] py-[14px] pl-[15px] font-medium rounded-md w-[44%] text-[rgba(255,255,255,.7)]"
                        />
                        <button onClick={handleSubmit}
                            style={{ marginLeft: "15px", borderRadius: "8px" }}
                            className="bg-red-600 text-white py-[15px] px-[45px]"
                        >
                            {contentText[language].button}
                        </button>
                    </div>
                </div>

                <h4
                    className="text-[rgba(255,255,255,.7)] pt-[60px]"
                    style={{ fontSize: "17px", color: "rgba(255,255,255,.7)" }}
                >
                    {contentText[language].question}
                    <Link to={contentText[language].phoneLink[0].to} style={{ fontSize: "17px", color: "rgba(255,255,255,.7)" }}>
                        {" " + contentText[language].phoneLink[0].phone}
                    </Link>
                </h4>

                <CRow>
                    {menuText[language].map((item, index) => (
                        <CCol lg={3} md={4} sm={6} key={index}>
                            <div>
                                <h4
                                    style={{
                                        fontSize: "18px",
                                        marginTop: "30px",
                                        fontWeight: "500",
                                        color: "rgba(255,255,255,.7)"
                                    }}
                                >
                                    {item.title}
                                </h4>
                                <ul className="m-0 p-0">
                                    {item.menuText.map((link, idx) => (
                                        <li
                                            key={idx}
                                            className="pb-1"
                                            style={{ fontSize: "17px", color: "rgba(255,255,255,.7)" }}
                                        >
                                            <Link to={link.to} style={{ color: "rgba(255,255,255,.7)" }}>
                                                {link.text}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CCol>
                    ))}
                </CRow>

                <div className="w-[120px] mt-[30px]">
                    <CFormSelect
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        size="md"
                        className="w-[50px]"
                        aria-label="Language select"
                    >
                        <option value="en">English</option>
                        <option value="hi">हिन्दी</option>
                    </CFormSelect>
                    <p
                        className="pt-[25px]"
                        style={{ fontSize: "17px", color: "rgba(255,255,255,.7)" }}
                    >
                        {contentText[language].location}
                    </p>
                </div>
            </CContainer>
            {/* scroll top to bottom */}
            <div>
                {isScroll && (
                    <button onClick={handleScroll} className="text-white fixed text-center bottom-[35px] right-[35px] bg-red-600 z-50 shadow-2xl w-[45px] h-[45px]" style={{color: "#fff",borderRadius: "5px"}}>
                    <div className="animate-bounce">
                      <i className="bi bi-arrow-up"></i>
                    </div>
                </button>
                )}
            </div>
        </footer>
    );
};
