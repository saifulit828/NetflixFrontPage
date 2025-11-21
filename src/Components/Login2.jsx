import { CCol, CContainer, CRow } from '@coreui/react';
import logo from '../assets/Logonetflix.png';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../HomeComponents/AuthProvider';
const Login2 = () => {
    const [isLogin, setIsLogin] = useState(AuthContext);
    //login state
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false)
    // sign up state
    const [signEmail, setSignEmail] = useState('');
    const [signPassword, setSignPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();
    const handleSubmit = (e) => {
         e.preventDefault();
         if(isLogin){
            if(email === "saiful12345@gmail.com" && password === "123456"){
            alert("Login Successful!");
            navigate("/home")
         }else{
            alert("Invalid Password");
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
            console.log("Sign Up :", signEmail, signPassword)
            resetForm()

         }
    }
    useEffect(()=>{
        resetForm();
        setShowPassword(false);
        setShowConfirmPassword(false)        
    },[isLogin])
    const resetForm = () => {
        setEmail("");
        setPassword("");
        setSignEmail("");
        setSignPassword("")
        setConfirmPassword("")
    }
    return (
        <section>
              <CContainer>
                    <CRow>
                         <CCol lg={12} md={6} sm={12}>
                              <div>
                                   <img src={logo} alt="" className='mt-[45px] w-[200px] h-auto object-contain' />
                              </div>
                              <div className='max-w-[400px] mx-auto mt-[50px] rounded-[5px] p-4 bg-white' style={{boxShadow: "0 0 10px rgba(0,0,0,0.2)"}}>
                                <div className='flex gap-3 justify-center'>
                                  <button onClick={()=> setIsLogin(true)} className={`${isLogin ? "bg-blue-700 text-white" : "bg-gray-400 text-gray-800"} py-[8px] w-full rounded-[5px] shadow-md cursor-pointer`} style={{borderRadius: "5px"}}>Login</button>
                                  <button onClick={()=> setIsLogin(false)} className={`${isLogin ? "bg-gray-400 text-gray-800" : "bg-blue-700 text-white"} py-[8px] w-full cursor-pointer shadow-md`} style={{borderRadius: "5px"}}>Sign Up</button>
                              </div>
                              <form className='pt-[10px]' onSubmit={handleSubmit}>
                                  <h2 className='text-orange-700 font-bold capitalize text-[20px]' style={{fontSize: "20px", color: "blue"}}>{isLogin ? "Sign In" : "Sign Up"}</h2>
                                  <input type="email" value={isLogin ? email : signEmail} className='border outline-0 py-[6px] pl-[10px] text-gray-800 w-full' style={{borderRadius: "5px"}} onChange={(e)=> isLogin ? setEmail(e.target.value) : setSignEmail(e.target.value)} placeholder='Enter Your Email'/>
                                  {/* password */}
                                  <div className='mt-[10px] relative'>
                                      <input type={showPassword ? "text" : "password"} value={isLogin ? password : signPassword} className='outline-0 border text-gray-800 py-[6px] pl-[10px] w-full' placeholder='Enter Your Password' style={{borderRadius: "5px"}} onChange={(e)=> isLogin ? setPassword(e.target.value) : setSignPassword(e.target.value)}/>
                                      <button onClick={(e)=> {e.preventDefault(); setShowPassword(!showPassword)} } type='button' className='absolute top-[10px] right-[15px] shadow-none'>{showPassword ? <i className='bi bi-eye'/> : <i className='bi bi-eye-slash'/>}</button>
                                  </div>
                                  {/* confirm password */}
                                  {!isLogin && (
                                     <div className='relative mt-[10px]'>
                                           <input type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e)=> setConfirmPassword(e.target.value)} className='outline-0 border py-[6px] w-full text-gray-800 pl-[10px]' style={{borderRadius: "5px"}} placeholder='Enter Your Confrim Password'/>
                                           <button onClick={(e) => {e.preventDefault(); setShowConfirmPassword(!showConfirmPassword)}} className='absolute top-[8px] right-[15px]'>{showConfirmPassword ? <i className='bi bi-eye'/> : <i className='bi bi-eye-slash'/>}</button>
                                     </div>
                                  )}
                                  {/* forgot password */}
                                  {isLogin && (
                                     <div className='mt-[10px] flex justify-end'>
                                         <h5 onClick={()=> alert("Redirect to forgot password page or modal")} className='font-semibold capitalize cursor-pointer' style={{color: "blue",fontSize: "16px"}}>Forgot Password</h5>
                                     </div>
                                  )}
                                  {/* login and sign up button */}
                                  <button type='submit' className='w-full mt-3 py-[6px] bg-blue-700 text-white' style={{borderRadius: "5px"}}>{isLogin ? "Login" : "Sign Up"}</button>
                                  {isLogin ? (
                                      <div className='mt-[10px]'>
                                          <p className='text-center'>Not a member {""}
                                             <button type='button' className='text-blue-700 font-semibold' onClick={()=> setIsLogin(false)}>Sign Up Now</button>
                                          </p>
                                      </div>
                                  ): (
                                    <div className='mt-[10px]'>
                                        <p className='text-center mt-[10px]'>Already have an account {""}
                                            <button type='button' className='text-blue-700 font-semibold' onClick={()=> setIsLogin(true)}>Sign In</button>
                                        </p>
                                    </div>
                                  )}
                              </form>
                              </div>
                         </CCol>
                    </CRow>
              </CContainer>
        </section>
    )
}
export default Login2;