import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const ContextNetlix = createContext();
const NetflixContext = ({children}) => {
    const [logIn, setLogIn] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    // confirm password state
    const [confrimPassword, setConfrimPassword] = useState("");
    const [showConfrimPassword, setShowConfrimPassword] = useState(false);
    // select state
    const [language, setLanguage] = useState("en");
    const [input, setInput] = useState("");
    const [visible, setVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [footerInput, setFooterInput] = useState("");
    // scroll to top
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();
    // handleSignIn
    const handleSignIn = (e) => {
          e.preventDefault();
        if(logIn) {
            if(!email?.trim() || !password?.trim()){
                return("Please fill the all input")
            }
            if(email === "safroy56@gmail.com" || password === "123456"){
                alert("login successful!");
                navigate("/home");
                resetForm();
            }else{
                 alert("invalid password");
                 resetForm();
            }
        }else{
            if(!email?.trim() || !password?.trim() || !confrimPassword?.trim()){
                alert("please fill the all input")
            }
            if(password !== confrimPassword){
                alert("do not match password");
                return;
            }
            alert("sign up successful");
            console.log(`Submited:
                Email: ${email},
                Password: ${password},
                Confirmpassword: ${confrimPassword}`
            )
            setLogIn(true);
            resetForm()
        }
    }
    // reset from
    const resetForm = () => {
        setEmail("");
        setPassword("");
        setConfrimPassword("")
    }
    // handleInput
    const handleInput = (e) => {
         e.preventDefault();
         console.log(`Submited: Email: ${input}`);
         setInput("")
    }
    // handleFooterInput
    const handleFooterInput = (e) => {
        e.preventDefault();
        console.log(`Submited: Email: ${footerInput}`);
        setFooterInput("");
    }
    // handleScroll
    const handleScroll = () => {
         window.scrollTo({
             behavior: "smooth",
             top:0
         })
    }
    // scroll top to bottom
    const scrollToptoBottom = () => {
        if(document?.body?.scrollTop || document?.documentElement?.scrollTop > 100) {
            setIsScrolled(true);
        }else{
            setIsScrolled(false)
        }
    }
    useEffect(()=>{
        window.addEventListener("scroll", scrollToptoBottom);
        return () => window.removeEventListener("scroll", scrollToptoBottom);
    })
    return(
        <ContextNetlix.Provider value={{logIn, email, setLogIn, setEmail, password, setPassword, showPassword, setShowPassword, confrimPassword, setConfrimPassword, showConfrimPassword, setShowConfrimPassword, handleSignIn, navigate, language, setLanguage, input, setInput,handleInput, visible, setVisible, selectedItem, setSelectedItem, footerInput, setFooterInput, handleFooterInput, handleScroll, isScrolled }}>
                {children}
        </ContextNetlix.Provider>
    )
}
export default NetflixContext;