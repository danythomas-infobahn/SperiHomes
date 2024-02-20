import { isEmpty, validateEmail, validatePhone } from '../../components/Regex';

export const ValidationSchema = {
  firstName: (value, label) => {
    if (isEmpty(value, label)) return isEmpty(value, label);
    return false;
  },
  lastName: (value, label) => {
    if (isEmpty(value, label)) return isEmpty(value, label);
    return false;
  },
  category: (value, label) => {
    if (isEmpty(value, label)) return isEmpty(value, label);
    return false;
  },
  email: (value, label) => {
    if (isEmpty(value, label)) {
      return isEmpty(value, label);
    }
    if (!validateEmail(value)) {
      return `Enter a valid ${label}`;
    }
    return false;
  },
  phoneNumber: (value, label) => {
    if (isEmpty(value, label)) {
      return isEmpty(value, label);
    }
    if (!validatePhone(value)) {
      return `Enter a valid ${label}`;
    }
    return false;
  },
  Dummy: (value, label) => {
    if (isEmpty(value, label)) return isEmpty(value, label);
    return false;
  },
};
