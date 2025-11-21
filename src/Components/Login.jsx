import React, { useState, useEffect } from 'react';
import logo from '../assets/Logonetflix.png';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  // Login states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Sign Up states
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [confirmShowPassword, setConfirmShowPassword] = useState(false);
  const navigate = useNavigate();

  // Reset all form fields
  const resetForm = () => {
    setLoginEmail('');
    setLoginPassword('');
    setSignupEmail('');
    setSignupPassword('');
    setConfirmPassword('');
  };
  // Reset form values on toggle between login/signup
  useEffect(() => {
    resetForm();
    setShowPassword(false);
    setConfirmShowPassword(false);
  }, [isLogin]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // Hardcoded login validation
      if (loginEmail === 'saiful66261@gmail.com' && loginPassword === 'mypassword') {
        alert('Login successful');
        navigate('/home');
        resetForm();
      } else {
        alert('Invalid email or password');
        resetForm();
      }
    } else {
      // Sign Up validation
      if (!signupEmail || !signupPassword || !confirmPassword) {
        alert('Please fill in all fields');
        return;
      }
      if (signupPassword !== confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      alert('Sign Up successful!');
      setIsLogin(true);
      resetForm();
    }
  };

  return (
    <div className='w-[1280px] mx-auto'>
      <div className='w-7xl mt-[45px] pl-[100px]'>
        <img src={logo} alt="Logo" className='w-[200px] shadow-2xl' />
      </div>

      <div className='max-w-[400px] mt-[60px] mx-auto bg-white shadow-2xl rounded-md py-[15px] px-[25px]'>
        <div className='flex justify-between mb-[20px]'>
          <button
            className={`${isLogin ? 'bg-blue-800 text-white' : 'bg-gray-300 text-black'} py-[10px] px-[25px] w-full mr-2`}
            onClick={() => setIsLogin(true)}
          >
            Sign In
          </button>
          <button
            className={`${!isLogin ? 'bg-blue-800 text-white' : 'bg-gray-300 text-black'} py-[10px] px-[25px] w-full`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <h4 className='pt-[10px] font-semibold text-lg text-center'>
            {isLogin ? 'Login Form' : 'Sign Up Form'}
          </h4>

          {/* Email Input */}
          <div className='w-full mb-[10px] mt-[15px]'>
            <input
              type='email'
              placeholder='Enter Your Email'
              className='border border-sky-800 py-[10px] pl-[10px] text-gray-700 outline-0 rounded-sm w-full'
              value={isLogin ? loginEmail : signupEmail}
              onChange={(e) =>
                isLogin ? setLoginEmail(e.target.value) : setSignupEmail(e.target.value)
              }
            />
          </div>

          {/* Password Input */}
          <div className='w-full mb-[10px] relative'>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder='Enter Your Password'
              className='border border-sky-800 py-[15px] pl-[10px] text-gray-700 outline-0 rounded-sm w-full'
              value={isLogin ? loginPassword : signupPassword}
              onChange={(e) =>
                isLogin ? setLoginPassword(e.target.value) : setSignupPassword(e.target.value)
              }
            />
            <button
              type='button'
              onClick={(e) => {
                e.preventDefault();
                setShowPassword(!showPassword);
              }}
              className='absolute top-[25%] right-[5%]'
            >
              {showPassword ? <i className='bi bi-eye' /> : <i className='bi bi-eye-slash' />}
            </button>
          </div>

          {/* Confirm Password - only for Sign Up */}
          {!isLogin && (
            <div className='w-full mb-[15px] relative'>
              <input
                type={confirmShowPassword ? 'text' : 'password'}
                placeholder='Confirm Your Password'
                className='border border-sky-800 py-[15px] pl-[10px] text-gray-700 outline-0 rounded-sm w-full'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type='button'
                onClick={(e) => {
                  e.preventDefault();
                  setConfirmShowPassword(!confirmShowPassword);
                }}
                className='absolute top-[25%] right-[5%]'
              >
                {confirmShowPassword ? <i className='bi bi-eye' /> : <i className='bi bi-eye-slash' />}
              </button>
            </div>
          )}

          {/* Forgot Password */}
          {isLogin && (
            <p
              className='flex justify-end mb-[10px] text-sm text-blue-700 cursor-pointer'
              onClick={() => alert('Redirect to forgot password page or modal')}
            >
              Forgot Password?
            </p>
          )}

          {/* Submit Button */}
          <button
            type='submit'
            className='bg-blue-800 text-white py-[10px] w-full text-center rounded-sm'
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>

          {/* Switch Between Forms */}
          <p className='my-[20px] pt-[10px] text-center text-sm'>
            {isLogin ? (
              <>
                Not a member?{' '}
                <span
                  onClick={() => setIsLogin(false)}
                  className='text-blue-800 font-semibold cursor-pointer'
                >
                  Sign Up Now
                </span>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <span
                  onClick={() => setIsLogin(true)}
                  className='text-blue-800 font-semibold cursor-pointer'
                >
                  Sign In
                </span>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
