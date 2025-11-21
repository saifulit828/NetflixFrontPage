import { createContext } from "react";

export const CalculatorContext = createContext();
const CalculatorProvider = ({children}) =>{
    return(
        <CalculatorContext.Provider value={{}}>
               {children}
        </CalculatorContext.Provider>
    )
}
export default CalculatorProvider;