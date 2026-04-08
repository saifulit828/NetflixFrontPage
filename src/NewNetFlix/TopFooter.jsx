import { useContext } from 'react';
import ButtonComponents from './ButtonComponents';
import { ContextNetlix } from './NetflixContext';
import { FooterHeadInfo, FooterInputInfo } from './FooterInfo';
const TopFooter = () => {
    const {language, footerInput, setFooterInput, handleFooterInput} = useContext(ContextNetlix)
    return (
        <div className="top_footer">
             <h2 className='pb-2'>{FooterHeadInfo[language].title}</h2>
             <div className="form_group2">
                 <input type={FooterInputInfo[language]?.type} value={footerInput} onChange={(e)=> setFooterInput(e.target.value)} id={FooterInputInfo[language]?.id} placeholder={FooterInputInfo[language]?.placeholder} className="form_input2"/>
                 <label htmlFor={FooterInputInfo[language]?.id} className="form_floting2">{FooterInputInfo[language]?.placeholder}</label>
                 {/* button */}
                 <ButtonComponents type='submit' onclick={handleFooterInput} text={FooterInputInfo[language]?.btnText} className="py-[10px] px-[25px] text-white bg-red-700 font-semibold capitalize" style={{borderRadius: "5px"}}/>
             </div>
        </div>
    )
}
export default TopFooter;