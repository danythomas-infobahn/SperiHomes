import { isEmpty, validateEmail, validatePhone } from '../../components/Regex';

export const formConfig = [
  {
    label: 'First Name',
    key: 'firstName',
    handleValidation: (value, label) => {
      if (isEmpty(value, label)) return isEmpty(value, label);
      return false;
    },
  },
  {
    label: 'Last Name',
    key: 'lastName',
    handleValidation: (value, label) => {
      if (isEmpty(value, label)) return isEmpty(value, label);
      return false;
    },
  },
  {
    label: 'Catagory',
    key: 'catagory',
    options: [
      { value: '', key: 'Select Catagory' },
      { value: 'Dummy1', key: 'Dummy1' },
      { value: 'Dummy2', key: 'Dummy2' },
      { value: 'Dummy3', key: 'Dummy3' },
    ],
    handleValidation: (value, label) => {
      if (isEmpty(value, label)) return isEmpty(value, label);
      return false;
    },
  },
  {
    label: 'Email',
    key: 'email',
    handleValidation: (value, label) => {
      if (isEmpty(value, label)) {
        return isEmpty(value, label);
      }
      if (!validateEmail(value)) {
        return `Enter a valid ${label}`;
      }
      return false;
    },
  },
  {
    label: 'Phone',
    key: 'phoneNumber',
    handleValidation: (value, label) => {
      if (isEmpty(value, label)) {
        return isEmpty(value, label);
      }
      if (!validatePhone(value)) {
        return `Enter a valid ${label}`;
      }
      return false;
    },
  },
  {
    label: 'Dummy',
    key: 'Dummy',
    handleValidation: (value, label) => {
      if (isEmpty(value, label)) return isEmpty(value, label);
      return false;
    },
  },
];
