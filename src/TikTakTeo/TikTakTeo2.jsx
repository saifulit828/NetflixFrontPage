import { useContext } from "react";
import { TTTContext } from "./TikTakContext";

const TikTakTeo2 = () => {
    const {square, winner ,handleSquare, isTrun, handleReset, winnerCombo} = useContext(TTTContext);
    return (
       <div className=" mx-auto flex justify-center mt-3 flex-col items-center" style={{alignItems: "center"}}>
           <h4 className="text-center font-bold capitalize bg-linear-90 via-orange-600 to-blue-600 from-purple-600 bg-clip-text" style={{WebkitTextFillColor: 'transparent', WebkitBackgroundClip: "text", fontSize: "32px"}}>TikTakTeo</h4> 
           <p className="font-semibold" style={{fontSize: "20px"}}>{winner ? `Winner Team is ${winner}` : `Next Player Turn is ${isTrun ? "X" : "O"}`}</p> 
           <div className="grid grid-cols-3 grid-rows-3 gap-3">
              {Array.from({length:9}).map((_, index)=>{
                const isWinnerCombo = winnerCombo.includes(index)
               return  <button onClick={() => handleSquare(index)} key={index} className={`${isWinnerCombo ? "border-green-600 bg-green-500 text-white" : "border-sky-600 bg-transparent"} w-[100px] h-[100px] border-2 cursor-pointer text-2xl  font-bold`} style={{fontSize: "48px"}}>
                      {square[index]}
                </button>
              })}
           </div>
           <buttonon onClick={handleReset} style={{borderRadius: "5px"}} className="bg-red-700 font-bold mt-3 capitalize py-[8px] px-[25px] text-white cursor-pointer rounded-[5px] shadow-md">Reset Game</buttonon>
       </div>
    )
}
export default TikTakTeo2;