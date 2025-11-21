import { createContext, useState } from "react";

export const AuthContext = createContext();
const AuthProvider = ({children}) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [language, setLanguage] = useState("en");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Log in Email Address: ", email);
        setEmail("")
    }
    return (
        <AuthContext.Provider value={{isLogin, setIsLogin, email, setEmail,handleSubmit, language, setLanguage}}>
                {children}
        </AuthContext.Provider>
    )
}
export default AuthProvider;