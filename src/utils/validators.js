export const validateEmail = (email) => {

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);

};

export const validatePassword = (password) => {

  return password.length >= 8;

};

export const validatePhone = (phone) => {

  const phoneRegex = /^[6-9]\d{9}$/;

  return phoneRegex.test(phone);

};

export const validateName = (name) => {

  return name.trim().length >= 3;

};

export const validateConfirmPassword = (

  password,

  confirmPassword

) => {

  return password === confirmPassword;

};

export const validateRegisterForm = (formData) => {

  const errors = {};

  if (!validateName(formData.name)) {

    errors.name =
      "Name must be at least 3 characters.";

  }

  if (!validateEmail(formData.email)) {

    errors.email =
      "Please enter a valid email.";

  }

  if (!validatePassword(formData.password)) {

    errors.password =
      "Password must contain at least 8 characters.";

  }

  if (

    !validateConfirmPassword(

      formData.password,

      formData.confirmPassword

    )

  ) {

    errors.confirmPassword =
      "Passwords do not match.";

  }

  return errors;

};

export const validateLoginForm = (formData) => {

  const errors = {};

  if (!validateEmail(formData.email)) {

    errors.email =
      "Please enter a valid email.";

  }

  if (!formData.password) {

    errors.password =
      "Password is required.";

  }

  return errors;

};