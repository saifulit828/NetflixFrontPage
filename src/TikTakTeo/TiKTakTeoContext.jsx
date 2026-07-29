import React, { createContext, useState } from 'react'
export const tttContext = createContext();
const TiKTakTeoContext = ({children}) => {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);
  const [square, setSquare] = useState(Array(9).fill(null));
  const [isTurn, setIsTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  return (
    <tttContext.Provider value={{loading, err}}>
         {children}
    </tttContext.Provider>
  )
}

export default TiKTakTeoContext;
