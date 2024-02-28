import { isEmpty, validateName } from '../../components/Regex';

export const formConfig = [
  {
    label: 'Worker Type',
    key: 'name',
    handleValidation: (value, label) => {
      if (isEmpty(value, label)) return isEmpty(value, label);
      if (!validateName(value)) {
        return `Enter a valid ${label}`;
      }
      return false;
    },
  },
  {
    label: 'Type',
    key: 'workerTypeId',
    handleValidation: (value, label) => {
      if (isEmpty(value, label)) return isEmpty(value, label);
      return false;
    },
  },
];
