import { CCol, CContainer, CRow } from '@coreui/react';
import logo from '../assets/Logonetflix.png';
import { Link } from 'react-router-dom';
import ButtonComponents from './ButtonComponents';
import { useContext } from 'react';
import { LogInContext } from './LogInProvider';
import { BannerInfo } from './bannerInfo';
function HomeBanner () {
    const {setLogin, navigate, language, setLanguage, input, setInput, handleSubmit} = useContext(LogInContext);
    return (
        <section id="banner">
             <CContainer>
                  <CRow>
                     <CCol lg={6} md={6} sm={12}>
                        <Link to="/">
                            <img src={logo} alt="" className='w-[200px] md:w-[180px] mt-[15px] cursor-pointer'/>
                        </Link>
                     </CCol>
                     <CCol lg={6} md={6} sm={12} className='relative z-20 pt-[15px]'>
                        <div className='flex justify-end gap-3'>
                           <select className='outline-0 cursor-pointer border py-[7px] px-[10px] text-white' style={{borderRadius: "5px"}} value={language} onChange={(e)=> setLanguage(e.target.value)}>
                             <option value="en" className='text-black'>English</option>
                             <option value="hi" className='text-black'>हिन्दी</option>
                         </select>
                          <ButtonComponents type="submit" onClick={()=> {setLogin(true); navigate("/")}} text={BannerInfo[language].signIn} className="px-[15px]" style={{borderRadius: "5px"}}/>
                        </div>
                     </CCol>
                  </CRow>
                  {/* context */}
                  <CRow>
                      <CCol lg={12} className='text-center mx-auto mt-[200px] relative z-20' style={{marginTop: "160px",marginBottom: "100px"}}>
                            <div className='text-white'>
                                <h1 style={{fontSize: "52px",fontWeight: "bold"}} className='w-[50%] text-center mx-auto text-white font-bold capitalize'>{BannerInfo[language].title}</h1>
                                <h4>{BannerInfo[language].subTitle}</h4>
                                <p>{BannerInfo[language].para}</p>
                                <form onSubmit={handleSubmit} className='mt-[10px] flex justify-center items-center gap-2' style={{alignItems: "center"}}>
                                      <div className='w-[38%]'>
                                         <input value={input} onChange={(e)=> setInput(e.target.value)} type="text" placeholder={BannerInfo[language].email} className='outline-0 border border-white py-[10px] w-[100%] pl-[10px] rounded-[5px]'/>
                                      </div>
                                      <ButtonComponents type='submit' style={{borderRadius: "5px"}} className="text-white bg-red-700 w-[10%] py-[10px]" text={BannerInfo[language].btnText}/>
                                </form>
                            </div>
                      </CCol>
                  </CRow>
             </CContainer>
              <div className='backgrounBox'>
                      <span className='lineBackrgound'></span>                     
                  </div>
        </section>
    )
}
export default HomeBanner; 