import { useEffect, useState } from 'react';
import CustomModal from '../../components/CustomModal';

const RenderModalBody = ({ editData }) => {
  const fieldValues = [
    { label: 'First Name', key: 'firstName' },
    { label: 'Last Name', key: 'lastName' },
    { label: 'Category', key: 'category' },
    { label: 'Email', key: 'email' },
    { label: 'Phone', key: 'phoneNumber' },
  ];

  const Fields = {
    firstName: { value: editData?.firstName || '', error: '' },
    lastName: { value: editData?.lastName || '', error: '' },
    category: { value: editData?.category || '', error: '' },
    email: { value: editData?.email || '', error: '' },
    phoneNumber: { value: editData?.phoneNumber || '', error: '' },
  };

  const [Data, setData] = useState(Fields);

  useEffect(() => {
    setData(Fields);
  }, [editData]);

  const emailRegex = /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/;

  const phoneRegex = /^\d{6,15}$/;

  const validateEmail = (val) => emailRegex.test(val);

  const validatePhone = (val) => phoneRegex.test(val);

  const isEmpty = (value, label) => {
    if (!value?.trim()) {
      return `${label} is required`;
    }
    return false;
  };

  const ValidationSchema = {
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
  };

  const validate = () => {
    let isErrorOccurred = false;

    const currentDetails = { ...Data };

    Object.keys(ValidationSchema).forEach((key) => {
      const valueValidation = ValidationSchema[key](
        currentDetails[key]?.value,

        fieldValues.find(({ key: field }) => key === field)?.label ||
          key.toLowerCase().charAt(0).toUpperCase() + key.toLowerCase().slice(1)
      );

      if (valueValidation) {
        currentDetails[key].error = valueValidation;

        isErrorOccurred = true;
      } else {
        currentDetails[key].error = '';
      }
    });
    setData(currentDetails);
    return isErrorOccurred;
  };

  const handleClick = () => {
    const isErrorOccurred = validate();

    if (isErrorOccurred) {
      return;
    }

    handlePatch({
      id: editData?._id,
      data: { link: Data?.link?.value },
    });
  };

  const handleChange = (value, field) => {
    const currentData = { ...Data };

    currentData[field].value = value;

    currentData[field].error = '';

    const isErrorOccurred = validate();

    if (isErrorOccurred) return;

    setData(currentData);
  };

  const arrayOfArrays = [];

  for (let i = 0; i < fieldValues.length; i += 2) {
    arrayOfArrays.push([fieldValues[i], fieldValues[i + 1]]);
  }
  return (
    <>
      <div className="modal-body">
        <div className="lead-form">
          {arrayOfArrays?.map((fieldArray) => (
            <div className="mb-3">
              <div className="permInputs row ">
                {fieldArray
                  ?.filter((e) => e !== undefined)
                  ?.map(({ key, label, ...rest }) => (
                    <div className="col">
                      <div className="form-floating desig-inp">
                        <input
                          type="text"
                          className="form-control"
                          id="floatingName"
                          placeholder="Ronald"
                          onChange={({ target: { value } }) =>
                            handleChange(value, key)
                          }
                          {...rest}
                        />
                        <label for="floatingInput">
                          {label}
                          <span>*</span>
                        </label>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const RenderModalHeader = () => {
  return (
    <h5 className="modal-title" id="createLeadModalLabel">
      Create Worker
    </h5>
  );
};

const RenderModalFooter = ({ closeModal }) => {
  return (
    <div className="two-btn">
      <button
        type="button"
        onClick={closeModal}
        className="btn-common close "
        data-bs-dismiss="modal"
      >
        Close
      </button>
      <button
        type="submit"
        className="save btn-common green-btn"
        data-bs-dismiss="modal"
      >
        Save
      </button>
    </div>
  );
};

const AddEditModal = ({ closeModal, show }) => {
  return (
    <CustomModal
      show={show}
      closeModal={closeModal}
      footer={<RenderModalFooter closeModal={closeModal} />}
      header={<RenderModalHeader />}
      body={
        <RenderModalBody
          // isLoading={patchedLoader}
          // handlePatch={handlePatch}
          // customerData={EditData}
          closeModal={closeModal}
        />
      }
    />
  );
};

export default AddEditModal;
