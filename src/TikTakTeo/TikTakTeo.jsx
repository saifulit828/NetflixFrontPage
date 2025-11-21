import { useState } from "react"

export const TiKTakTeo = () => {
    const [square, setSquare] = useState(Array(9).fill(null));
    const [xTurn, setXIsTurn] = useState(true);
    const [winner, setWinner] = useState(null);
    const [combinaion, setCombination] = useState([])
    const winnerCombination = (square) => {
        let combination = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        ]
        for (let i = 0; i < combination.length; i++) {
            const [a, b, c] = combination[i]
            if(square[a] && square[a] === square[b] && square[a] === square[c]){
                setCombination([a,b,c])
                return square[a]
            }
        }
        return null;
    }
    const handleClick = (index) => {
        if(square[index] || winner) return null;
        const newSquare =  [...square];
        newSquare[index] = xTurn ? "X" : "O";
        setSquare(newSquare);
        setXIsTurn(!xTurn);

        // winnner result check
        const winnerResult = winnerCombination(newSquare);
        if(winnerResult){
            setWinner(winnerResult)
        }
    }
    const handleReset = () => {
        setSquare(Array(9).fill(null));
        setXIsTurn(true);
        setWinner(null);
        setCombination([])
    }
    return (
        <div>
             <h3 className="text-center py-[35px] font-semibold capitalize text-sky-600">TikTakTeo Game</h3>
             <h5 className="flex justify-center mx-auto">{winner ? ( <> Winner Player Is: {<span className="font-semibold" style={{color: "blue",fontSize: "24px", paddingLeft: "10px"}}>{winner}</span>} </>) : `Next Player Turn: ${xTurn ? "X" : "O"}`}</h5>
             <div className="grid grid-cols-3 gap-3 w-fit mx-auto">
                 {Array.from({length: 9}).map((_, index)=>{
                    const iscombinaion = combinaion.includes(index)
                    return  <div key={index} className="w-[100px] h-[100px]">
                        <button onClick={()=> handleClick(index)} className={` ${iscombinaion ? "text-green-500 bg-green-300" : "border-sky-600 bg-transparent"} w-[100px] h-[100px] border-2 text-center font-semibold`} style={{fontSize: "48px", color: ""}}>{square[index]}</button>
                    </div> 
                 }
                 )}
             </div>
             {/* reset button */}
              <div className="mx-auto mt-[20px] flex justify-center">
                  <button onClick={handleReset} className="bg-red-700 text-white py-[8px] px-[25px] rounded-md mx-auto">Reset Game</button>
              </div>
        </div>
    )
}