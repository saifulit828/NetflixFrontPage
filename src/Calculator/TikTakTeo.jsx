import { useState } from "react";

const TikTakTeo = () => {
    const [square, setSquare] = useState(Array(9).fill(null));
    const [isTurn, setIsTurn] = useState(true);
    const [winner, setWinner] = useState(null);
    const [Combination, setCombination] = useState([]);
    const winnerCombination = (square) => {
        let winnerCombo = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 4, 8], [2, 4, 6], [0, 3, 6],
            [1, 4, 7], [2, 5, 8]
        ]
        for (let i = 0; i < winnerCombo.length; i++) {
            const [a, b, c] = winnerCombo[i];
            if (square[a] && square[a] === square[b] && square[b] === square[c]) {
                setCombination([a, b, c]);
                return square[a]
            }
        }
        return null;
    }
    const handleClick = (index) => {
        if (square[index] || winner) return;
        const newSquare = [...square]
        newSquare[index] = isTurn ? "X" : "O"
        setSquare(newSquare);
        setIsTurn(!isTurn);

        //  result
        const winnerResult = winnerCombination(newSquare);
        if (winnerResult) {
            setWinner(winnerResult)
        }
    }
    const handleRest = () => {
        setSquare(Array(9).fill(null));
        setIsTurn(true);
        setWinner(null);
        setCombination([]);
    }
    return (
        <div className="max-w-[500px] h-full object-contain bg-[#222] p-3 rounded-[5px] mt-[30px]">
            <h2 className="text-white font-bold capitalize underline text-center mb-3" style={{ color: "blue" }}>
                TikTakTeo</h2>
                 {/* winner message */}
                <p className="text-white text-center">{winner ? (<>
                   Winner Player Is <span className="text-orange-700 font-bold text-2xl">{winner}</span>
                </>) : (
                     <>
                       Next Player Turn Is <span className="text-blue-600 font-semibold">{isTurn ? "X" : "O"} </span>
                     </>
                )}</p>
                <ul className="m-0 p-0 grid grid-cols-3 gap-2">
                {Array.from({ length: 9 }).map((_, index) => {
                    const iswinnerCombo = Combination.includes(index);
                    return <li key={index}>
                        <button onClick={() => handleClick(index)} 
                          style={{fontSize: "48px", background: iswinnerCombo ? "green" : "transparent", color: iswinnerCombo ? "white" : "white" , borderColor: iswinnerCombo ? "green" : "gray"}}
                         className={`w-[100px] h-[100px] border  ${iswinnerCombo ? "border-green-600 bg-green-400 text-green-600" : "border-gray-700"}"`} >{square[index]}</button>
                    </li>
                })}
            </ul> 
            {/* reset game button */}
            <button onClick={handleRest} className="py-[6px] px-[25px] bg-red-700 text-white mt-[25px] flex justify-center mx-auto" style={{ background: "red", marginTop: "15px", padding: "12px 25px" }}>Reset Game</button>
        </div>
    )
}
export default TikTakTeo;