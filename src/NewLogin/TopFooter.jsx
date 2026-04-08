import { useContext } from "react";
import { LogInContext } from "./LogInProvider";
import ButtonComponents from './ButtonComponents';
import { FooterInfo } from "./FooterInfo";

const TopFooter = () => {
    const {select, setSelect, handleSelect, language2} = useContext(LogInContext);
    return (
        <div className="w-[800px] mx-auto flex justify-center flex-col pb-10">
            <p className="text-white text-center">{FooterInfo[language2].inputText}</p>
            <form onSubmit={handleSelect} className="flex gap-2 justify-center">
                <div className="form_group">
                     <input type="email" value={select} id="mail" placeholder={FooterInfo[language2].email}className="input_field" onChange={(e)=> setSelect(e.target.value)}/>
                     <label htmlFor="mail" className="floating_label">{FooterInfo[language2].email}</label>
                </div>
                <ButtonComponents style={{borderRadius: "5px"}} text={FooterInfo[language2].btnText} type="submit" className="px-[45px] py-[12px] rounded-[5px]" />
            </form>
        </div>
    )
}
export default TopFooter; 