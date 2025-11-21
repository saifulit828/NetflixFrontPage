import { useState } from "react";
import ButtonComponents from "./ButtonComponents";

const TopFooter = () => {
   const [input, setInput] = useState("");
   const handleSubmit = (e) => {
       e.preventDefault();
       console.log("email address:", input);
       setInput("");
   }
    return (
        <form onSubmit={handleSubmit} className="max-w-[600px] mx-auto text-center pb-[40px]">
             <label className="text-white text-center items-center mx-auto mb-[10px] flex justify-center">Ready to watch? Enter your email to create or restart your membership.</label> 
             <div className="flex justify-center w-full gap-2 mt-2">
                 <input placeholder="Email Address" type="eamil" value={input} onChange={(e)=> setInput(e.target.value)} className="border outline-0 border-gray-400 rounded-[5px] py-[10px] pl-[10px] text-white w-[75%]" />
                 <ButtonComponents text="Get Started" type="submit" className="bg-red-700 text-white py-[10px]"/>
             </div>
        </form>
    )
}
export default TopFooter;