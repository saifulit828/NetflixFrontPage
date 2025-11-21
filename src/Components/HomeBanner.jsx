import { CCol, CContainer, CFormSelect, CNav, CRow } from '@coreui/react';
import React, { useState } from 'react';
import logo from '../assets/Logonetflix.png';
import './Homebanner.scss';
import { Link } from 'react-router-dom';
const HomeBanner = () => {
    const [email, setEmail] = useState("");
    const [language, setLanguage] = useState("en")
    const handleSubmit = (e) => {
       e.preventDefault();
       console.log("submited:", email);
       setEmail("")
    }
    const content = {
        en: {
          title: "Unlimited movies, TV shows and more",
          subTitle:"Starts at ₹149. Cancel at any time.",
          para: "Ready to watch? Enter your email to create or restart your membership.",
          signIn: "Sign In",
          Linktext: "Get Get Started",
          Inputtext: "Email Address"
        },
        hi: {
           title: "असीमित फिल्में, टीवी शो और अधिक",
            subtitle: "₹149 से शुरू। किसी भी समय रद्द करें।",
            para: "देखने के लिए तैयार? अपनी सदस्यता बनाने या पुनः शुरू करने के लिए अपना ईमेल दर्ज करें।",
            Linktext: "शुरू करें",
            signIn: "साइन इन करें",
            Inputtext: "मेल पता"
        }
    }
  return (
    <section className='pt-[20px] banner'>
         <CContainer>
              <CRow>
                  <CCol lg={6}>
                     <div>
                         <img src={logo} alt="" className='w-[180px]'/>
                     </div>
                  </CCol>
                  <CCol lg={6} className='flex flex-col justify-end' style={{marginRight: "auto"}}>
                    <div className='flex justify-end'>
                      <CFormSelect value={language} onChange={(e)=> setLanguage(e.target.value)} size="md" className=" w-[50px]" aria-label="Large select example">
                        <option value="en">English</option>
                        <option value="hi">हिन्दी</option>
                    </CFormSelect>
                    <button style={{marginLeft: "15px"}} className='bg-red-700 ml-3 text-white py-[8px] px-[10px] rounded-md'>
                        <Link to="/" className='text-center text-white decoration-0'>{content[language].signIn}</Link>
                    </button>
                    </div>
                  </CCol>
              </CRow>
              {/* banner content */}
               <CRow className='mb-[60px]'>
                 <CCol>
                     <div className='text-center pt-[120px] text-white text_info'>
                         <h1 className='text-[56px] font-semibold mb-[10px]'>{content[language].title}</h1>
                         <h4>{content[language].subTitle}</h4>
                         <p>{content[language].para}</p>
                         <div className='flex justify-center' style={{alignItems: "center"}}>
                            <div className='w-full'>
                                 <input type="text" placeholder={content[language].Inputtext} className='w-[44%] outline-0 py-[12px] pl-[10px] border border-[rgba(255,255,255,.6)] rounded-md' value={email} onChange={(e)=> setEmail(e.target.value)}/>
                                 <button onClick={handleSubmit} style={{marginLeft: "10px"}} className='shadow-none bg-red-700 text-white py-[14px] px-[25px] rounded-md'>{content[language].Linktext}</button>
                            </div>
                         </div>
                         </div>
                 </CCol>
               </CRow>
         </CContainer>
         <div className='mainbox'>
             <div className='bannerbefore'></div>
         </div>
    </section>
  )
}

export default HomeBanner;