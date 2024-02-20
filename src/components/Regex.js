const emailRegex = /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/;

const phoneRegex = /^\d{6,15}$/;

export const validateEmail = (val) => emailRegex.test(val);

export const validatePhone = (val) => phoneRegex.test(val);

export const isEmpty = (value, label) => {
  if (!value?.trim()) {
    return `${label} is required`;
  }
  return false;
};
