import { useContext } from "react";
import { LogInContext } from "./LogInProvider";
import { CCol, CContainer, CRow } from "@coreui/react";
import logo from "../assets/Logonetflix.png";
import "./Login.scss";
import ButtonComponents from "./ButtonComponents";

const LogIn = () => {
    const {
        login,
        setLogin,
        email,
        setEmail,
        password,
        setPassword,
        confirmPassword,
        setConfirmPassword,
        showPassword,
        setShowPassword,
        showConfirmPassword,
        setShowConfirmPassword,
        handleSignIn,
    } = useContext(LogInContext);

    // ---------------------------
    // INPUT FIELDS USING MAP
    // ---------------------------
    const inputField = [
        {
            type: "email",
            placeholder: "Enter Your Email",
            value: email,
            setter: setEmail,
        },
        {
            type: "password",
            placeholder: "Enter Your Password",
            value: password,
            setter: setPassword,
            show: showPassword,
            toggleShow: setShowPassword,
        },
    ];

    // Add Confirm Password only for Sign Up
    if (!login) {
        inputField.push({
            type: "password",
            isConfirm: true,
            placeholder: "Confirm Password",
            value: confirmPassword,
            setter: setConfirmPassword,
            show: showConfirmPassword,
            toggleShow: setShowConfirmPassword,
        });
    }

    return (
        <section>
            <CContainer>
                <CRow>
                    <CCol lg={12}>
                        <img src={logo} alt="" className="w-[180px] mt-[40px]" />
                    </CCol>

                    <CCol lg={12}>
                        <div className="max-w-[400px] mx-auto mt-[50px]">
                            <div className="bg-[rgba(0,0,0,0.7)] shadow-2xl p-4 rounded-[6px]">

                                <form>
                                    <h4 className="text-white font-bold">
                                        {login ? "Sign In" : "Sign Up"}
                                    </h4>

                                    {/* ---------------- INPUT MAP ---------------- */}
                                    {inputField.map((field, index) => (
                                        <div key={index} className="form_group relative">
                                            <input
                                                type={
                                                    field.show !== undefined
                                                        ? field.show
                                                            ? "text"
                                                            : "password"
                                                        : "email"
                                                }
                                                placeholder=" "
                                                className="form_input"
                                                value={field.value}
                                                onChange={(e) => field.setter(e.target.value)}
                                            />

                                            <label className="form_label">{field.placeholder}</label>

                                            {/* Eye button for password & confirm password */}
                                            {field.value && field.toggleShow && (
                                                <button
                                                    type="button"
                                                    className="absolute top-[12px] right-[20px] z-50 text-white"
                                                    onClick={() => field.toggleShow(!field.show)}
                                                >
                                                    {field.show ? <i className="bi bi-eye" /> : <i className="bi bi-eye-slash" />}
                                                </button>
                                            )}
                                        </div> 
                                    ))}


                                    {/* ------------ SUBMIT BUTTON -------------- */}
                                    <ButtonComponents
                                        type="submit"
                                        onClick={handleSignIn}
                                        text={login ? "Sign In" : "Sign Up"}
                                        className="w-full text-[20px] uppercase mt-1" style={{ borderRadius: "5px" }}
                                    />
                                    {/* ------------ TOGGLE LOGIN -------------- */}
                                    <p className="text-center text-white mt-3">
                                        {login ? "Don’t have an account?" : "Already have an account?"}
                                        <button
                                            type="button"
                                            className="text-sky-400 pl-1 font-bold hover:underline"
                                            onClick={() => setLogin(!login)}
                                        >
                                            {login ? "Sign Up" : "Sign In"}
                                        </button>
                                    </p>
                                </form>

                            </div>
                        </div>
                    </CCol>
                </CRow>
            </CContainer>
        </section>
    );
};

export default LogIn;
