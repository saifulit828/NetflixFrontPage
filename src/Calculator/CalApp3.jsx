import { useState } from "react";
import CButton from "./CButton";
import { topButton } from "./ButtonInfo";
import CalculateInfo from "./CalculateInfo";

const CalApp3 = () => {
    const [input, setInput] = useState("");
    const handleClick = (value) =>{
        setInput(input + value)
    }
    const handleCalculator = () => {
        try {
             setInput(eval(input).toString())
        } catch (error) {
            setInput("Error", error)
        }
    }
    const handleDel = () => {
        setInput(input.slice(0, -1))
    }
    const handleAc = () => {
        setInput("")
    }
    return (
        <div className="max-w-[300px] bg-[#222] p-4 rounded-[5px] mt-[30px]">
           <div>
               <input type="text" value={input} readOnly className="outline-0 shadow-md rounded-[5px] text-white py-[10px] w-full bg-[#000]"/>
           </div>
            <div className="grid gap-3 grid-cols-4">
                {topButton.map((btn,i)=>{
                    const clickHandler = btn.text === "AC" ? handleAc : handleDel;
                  return (
                   <CButton key={i} text={btn.text} onClick={clickHandler} style={{background: btn.background}} className={btn.className}/>
                  )
                  })}
            </div>
           <CalculateInfo handleClick={handleClick} handleCalculator={handleCalculator}/>
        </div>
    )
}
export default CalApp3;