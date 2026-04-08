import { createContext, useState } from "react";

export const TTTContext = createContext();
const TikTakContext = ({children}) => {
    const [square, setSquare] = useState(Array(9).fill(null));
    const [isTrun, setIsTurn] = useState(true);
    const [winner, setWinner] = useState(null);
    const [winnerCombo, setWinnerCombo] = useState([]);
    // winner combination
    const winnerCombination = (square) => {
          const winnerCombine = [
              [0,1,2], [3,4,5],[6,7,8],
              [0,4,8],[2,4,6],[0,2,6],
              [1,4,7],[2,5,8]
          ]
          for (let i = 0; i < winnerCombine.length; i++) {
              const [a, b, c] = winnerCombine[i]
             if(square[a] && square[a] === square[b] && square[b] === square[c]){
                 setWinnerCombo([a, b, c])
                return square[a]
             }
          }
          return null;
    }
    // handleSquare
    const handleSquare = (index) => {
        if(isTrun[index] || winner) return;
         const newSquare = [...square]
         newSquare[index] = isTrun ? "X" : "O"
         setSquare(newSquare);
         setIsTurn(!isTrun);

         //winner result
         const winnerResult = winnerCombination(newSquare);
         if(winnerResult) {
            setWinner(winnerResult)
         }
    }
    const handleReset = () => {
        setSquare(Array(9).fill(null));
        setIsTurn(true);
        setWinner(null);
        setWinnerCombo([]);
    }
    return ( 
        <TTTContext.Provider value={{square, winner, handleSquare, isTrun, handleReset, winnerCombo}}>
              {children}
        </TTTContext.Provider>
    )
}
export default TikTakContext;