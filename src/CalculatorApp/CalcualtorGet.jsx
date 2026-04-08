import { useState } from "react";
import { calculate } from "./CalculateData";
import { ButtonInfo } from "./ButtonInfo";
import ButtonComponents from "./ButtonComponents";
const CalculatorGet = () => {
    const [input, setInput] = useState("");
    const handleClick = () => {
        try {
            setInput(eval(input).toString())
        } catch (error) {
            setInput("Error", error)
        }
    }
    const handleCalculate = (value) =>{
         setInput(input + value)
    }
    const handleClear = () => {
        setInput("");
    }
    const handleDelete = () => {
        setInput(input.slice(0, -1))
    }
    return (
        <div className="flex justify-center flex-col items-center mt-3" style={{alignItems: "center"}}>
            <h4 className="text-center font-bold capitalize text-[20px] underline text-orange-700">Calculator</h4>
           <div className="bg-gray-100 rounded-[5px] shadow-md p-3">
               <input type="text" value={input} readOnly  className="border-1 w-full border-gray-400 py-[4px] px-[10px] text-right outline-0 "/>
               <div className="grid grid-cols-4 gap-2 mt-2">
                {ButtonInfo.map((btn,i)=>{
                    const handleClickCal = btn.text === "AC" ? handleClear : handleDelete ;
                    return (
                        <div className="col-span-2" key={i}>
                              <ButtonComponents text={btn.text} style={{background: btn.background}} className={`${btn.className} text-white w-full`} onClick={handleClickCal}/>
                      </div>
                       )
                     })}
               </div>
                <div className="grid grid-cols-4 gap-2 mt-2">
               {calculate.flat().map((key, index)=>(
                <ButtonComponents key={index} text={key} onClick={() => key === "=" ? handleClick() : handleCalculate(key)} className={` w-[45px] h-[45px] border-1 border-gray-300 ${ ["+", "*" ,"/", "-"].includes(key) ? "bg-sky-700 text-white" : key === "=" ? "bg-purple-700 text-white" : "bg-gray-400 text-black"}`}/>
               ))}
           </div>
           </div>
        </div>
    )
}
export default CalculatorGet;