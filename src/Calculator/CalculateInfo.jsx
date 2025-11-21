import { calculator } from "./CalculatorInfo";
import CButton from "./CButton";

const CalculateInfo = ({handleClick, handleCalculator}) => {
    return (
            <div className="grid grid-cols-4 gap-3 mt-3">
                {calculator.flat().map((key, index)=>(
                    <CButton key={index}
                     style={{background: key === "=" ? "blue" : ["-", "+", "/", "*"].includes(key) ? "orange" : "#333"
                     }}
                    onClick={()=> key === "=" ? handleCalculator() : handleClick(key)} text={key} className={`${["/","*","-","+"].includes(key) ? "bg-orange-700" : key === "=" ? "bg-blue-700" : "bg-gray-600" }`}/>
                ))}
            </div>
    )
}
export default CalculateInfo;