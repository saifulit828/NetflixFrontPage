import { CCol, CContainer, CRow } from "@coreui/react";
import logo from '../assets/Logonetflix.png';
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const LoginCopy = () => {
    const [isLogiin, setIsLogin] = useState(true);
    // login from 
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false)
    // sign up from 
    const [signEmail, setSignEmail] = useState("");
    const [signPassword, setSignPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showConfrimPassword, setShowCofrimPassword] = useState(false);
    const navigate = useNavigate();
    const resetForm = () => {
        setEmail("");
        setPassword("");
        setSignEmail("");
        setSignPassword("");
        setConfirmPassword("")

    }
    useEffect(()=>{
       resetForm();
       setShowPassword(false);
       setShowCofrimPassword(false);
    },[isLogiin])
    const handleSubmit = (e) => {
        e.preventDefault();
        if(isLogiin){
            if(email === "saiful66261@gmail.com" && password === "123456"){
                alert("login successful");
                navigate("/home");
                resetForm();
            }else{
                alert('Invalid email or password');
                resetForm();
            }
        }else{
            if(!signEmail || !signPassword || !confirmPassword){
                alert("please fill the all input");
                return;
            }
            if(signPassword !== confirmPassword){
                alert("do not match password");
                return;
            }
            alert("Sign up Successful!");
            setIsLogin(true);
            resetForm();
        }
        
    }
    return (
        <section className="pt-[40px]">
             <CContainer>
                   <CRow>
                      <CCol lg={12}>
                         <div>
                             <img src={logo} alt="" className="w-[180px] shadow-2xl"/>
                         </div>
                          {/* from  */}
                          <div className="bg-white mt-[40px] max-w-lg mx-auto py-[25px] px-[20px] shadow-2xl" style={{borderRadius: "8px"}}>
                             <div className="flex">
                                <button onClick={()=> setIsLogin(true)} className={`${isLogiin ? "bg-blue-700 text-white" : "bg-gray-300 text-[#151515]"} w-full cursor-pointer py-[12px] px-[45px]`} style={{fontSize: "20px", fontWeight: "500", textTransform: "capitalize",marginRight: "10px"}}>login</button>
                                 <button onClick={()=> setIsLogin(false)} className={` ${!isLogiin ? "bg-blue-700 text-white" : "bg-gray-300 text-[#151515]"} cursor-pointer w-full py-[12px] px-[45px]`} style={{fontSize: "20px", fontWeight: "500", textTransform: "capitalize"}}>Sign In</button>
                             </div>
                             {/* login & sign up */}
                              <form className="pt-[20px]" onSubmit={handleSubmit}>
                                 <h4 className="text-center" style={{fontSize: "24px",fontWeight: "500", color: "#242424"}}>{isLogiin ? "Login Form" : "Sign up Form"}</h4>
                                 {/* email */}
                                 <div className="mt-[20px]">
                                     <input type="email" placeholder="Enter Your Email" className="outline-0 py-[14px] border border-gray-500 pl-[10px] rounded-md w-full" value={isLogiin ? email : signEmail} onChange={(e)=> isLogiin ? setEmail(e.target.value) : setSignEmail(e.target.value)}/>
                                 </div>
                                 {/* password */}
                                   <div className="relative mt-[10px]">
                                       <input type={showPassword ? "text" : "password"} placeholder="Enter Your Password"  className="outline-0 py-[14px] border border-gray-500 pl-[10px] rounded-md w-full" value={isLogiin ? password : signPassword} onChange={(e)=> isLogiin ? setPassword(e.target.value) : setSignPassword(e.target.value)}/>
                                           <button type="button" onClick={(e)=> {e.preventDefault(); setShowPassword(!showPassword)}} className="absolute top-[25%] right-[5%]">{showPassword? <i className="bi bi-eye"/> : <i className="bi bi-eye-slash"/>}</button>
                                   </div>
                                   {/* confirm password */}
                                   {!isLogiin && (
                                      <div className="my-[20px] relative">
                                         <input type={showConfrimPassword ? "text" : "password"} placeholder="Enter Confrim Password" className="outline-0 py-[14px] border border-gray-500 pl-[10px] rounded-md w-full" value={confirmPassword} onChange={(e)=> setConfirmPassword(e.target.value)}/>
                                          <button type="button" onClick={(e)=> {e.preventDefault(); setShowCofrimPassword(!showConfrimPassword)}} className="absolute top-[25%] right-[5%]">{showConfrimPassword ? <i className="bi bi-eye"/> : <i className="bi bi-eye-slash"/>}</button>
                                      </div>
                                   )}
                                   {/* forgot password */}
                                   {isLogiin && (
                                       <div className="flex justify-end mt-[20px]">
                                       <h5 className="cursor-pointer" onClick={()=> alert("Redirect to forgot password page or modal")}>Forgot Password</h5>
                                   </div>
                                   )}
                                   {/* login and sign up button */}
                                   <button type="submit" style={{fontSize: " 18px", textTransform: "capitalize", marginTop: "20px"}} className="bg-blue-700 text-white w-full py-[8px] flex justify-center">{isLogiin ? "Login" : "sign Up"}</button>
                                   {/* switch Bwteen froms */}
                                   <p className="text-center mt-[20px]">
                                     {isLogiin ? (
                                        <div className="mt-[20px]">
                                            Not a Member?{' '}
                                            <span onClick={()=> setIsLogin(false)} className="text-blue-600 cursor-pointer underline font-semibold">
                                                 Sign Up Now
                                            </span>
                                        </div>
                                     ): (
                                        <div className="mt-[20px]">
                                            Already have an account? {' '}
                                            <span onClick={()=> setIsLogin(true)} className="text-blue-600 cursor-pointer underline font-semibold">
                                                Sign in
                                            </span>
                                        </div>
                                     )}
                                   </p>
                              </form>
                          </div>
                      </CCol>
                   </CRow>
             </CContainer>
        </section>
    )
}