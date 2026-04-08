export const getInputFields = (
  email, setEmail,
  password, setPassword,
  showPassword, setShowPassword,
  confirmPassword, setConfirmPassword,
  showConfirmPassword, setShowConfirmPassword,
  logIn
) => {
  const fields = [
    {
      type: "email",
      placeholder: "Enter Your Email",
      value: email,
      settle: setEmail
    },
    {
      type: "password",
      placeholder: "Enter Your Password",
      value: password,
      settle: setPassword,
      show: showPassword,
      toggleShow: setShowPassword
    }
  ];

  // add confirm password only in signup mode
  if (!logIn) {
    fields.push({
      type: "password",
      placeholder: "Confirm Password",
      value: confirmPassword,
      settle: setConfirmPassword,
      show: showConfirmPassword,
      toggleShow: setShowConfirmPassword
    });
  }

  return fields;
};