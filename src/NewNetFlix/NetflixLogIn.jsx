import { useContext } from "react";
import { ContextNetlix } from "./NetflixContext";
import logo from "../assets/Logonetflix.png";
import { CCol, CContainer, CRow } from "@coreui/react";
import ButtonComponents from "./ButtonComponents";
import { getInputFields } from "./NetflixLogInInputInfo";

const NetflixLogIn = () => {
  const {
    logIn,
    setLogIn,
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    confirmPassword,
    setConfirmPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    handleSignIn
  } = useContext(ContextNetlix);

  // ✅ generate fields correctly
  const inputField = getInputFields(
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    confirmPassword, 
    setConfirmPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    logIn
  );

  return (
    <section>
      <CContainer>
        <img
          src={logo}
          alt="logo"
          style={{ width: "180px", marginTop: "45px" }}
        />

        <CRow>
          <CCol lg={12}>
            <div className="max-w-[400px] mx-auto mt-[50px]">
              <div className="bg-[rgba(0,0,0,.7)] shadow-2xl rounded-[5px] p-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSignIn();
                  }}
                >
                  <h4 className="text-white text-2xl font-semibold pb-[15px]">
                    {logIn ? "Sign In" : "Sign Up"}
                  </h4>

                  {/* ✅ Dynamic Form */}
                  {inputField.map((field, index) => (
                    <div key={index} className="form_group relative">
                      <input
                        type={
                          field.show !== undefined
                            ? field.show
                              ? "text"
                              : "password"
                            : field.type
                        }
                        value={field.value}
                        placeholder={field.placeholder}
                        className="form_input"
                        onChange={(e) => field.settle(e.target.value)}
                      />

                      <label className="form_floting">
                        {field.placeholder}
                      </label>

                      {/* 👁️ Toggle password */}
                      {field.toggleShow && field.value && (
                        <button
                          type="button"
                          className="absolute top-[20%] right-[3%] text-white"
                          onClick={() =>
                            field.toggleShow(!field.show)
                          }
                        >
                          {field.show ? (
                            <i className="bi bi-eye" />
                          ) : (
                            <i className="bi bi-eye-slash" />
                          )}
                        </button>
                      )}
                    </div>
                  ))}

                  {/* ✅ Button */}
                  <ButtonComponents
                    onclick={handleSignIn}
                    text={logIn ? "Sign In" : "Sign Up"}
                    className="w-full py-[8px]"
                    style={{
                      fontSize: "18px",
                      fontWeight: "500",
                      borderRadius: "5px",
                      margin: "5px 0"
                    }}
                  />

                  {/* ✅ Switch Mode */}
                  <p className="text-white text-center mt-3">
                    {logIn
                      ? "Don't have an account?"
                      : "Already have an account?"}{" "}
                    <button
                      onClick={() => setLogIn(!logIn)}
                      type="button"
                      className="text-blue-700 font-semibold hover:underline"
                    >
                      {logIn ? "Sign Up" : "Sign In"}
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

export default NetflixLogIn;