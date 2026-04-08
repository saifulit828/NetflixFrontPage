import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const LogInContext = createContext();
const LogInProvider = ({ children }) => {
    const [login, setLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [language, setLanguage] = useState("en");
    const [input, setInput] = useState("");
     const [visible, setVisible] = useState(false);
     const [select, setSelect] = useState("");
     const [language2, setLanguage2] = useState("en")
    const navigate = useNavigate();
    //    sing in 
    useEffect(() => {
        resetForm();
        setShowPassword(false);
        setShowConfirmPassword(false)
    }, [login])
    const handleSignIn = (e) => {
        e.preventDefault();
        if (login) {
            if (!email.trim() || !password.trim()) {
                return alert("Please fill the all input")
            }
            if (email === "saiful56@gmail.com" && password === "123456") {
                alert("Login Successful!");
                navigate("/home");
                resetForm();
            } else {
                alert("Invalid Password");
                resetForm()
            }
        } else {
            if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
                return alert("please fill the all input")
            }
            if (password !== confirmPassword) {
                alert("do not match password");
                return;
            }
            alert("Sign up Successful!",);
            console.log(`Submited:
            Email: ${email},
            Password; ${password},
            Confrimpassword; ${confirmPassword}`)
            setLogin(true);
            resetForm();
        }
    }
    const resetForm = () => {
        setEmail("");
        setPassword("");
        setConfirmPassword("");
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submited:", input);
        setInput("")
    }
    const handleSelect = (e) => {
        e.preventDefault();
       console.log("Submited:", select);
       setSelect("")
    }
    return (
        <LogInContext.Provider value={{ login, setLogin, email, setEmail, password, setPassword, confirmPassword, setConfirmPassword, showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, handleSignIn, navigate, language, setLanguage, input, setInput, handleSubmit, visible, setVisible, select, setSelect,handleSelect,language2, setLanguage2 }}>
            {children}
        </LogInContext.Provider>
    )
}
export default LogInProvider;