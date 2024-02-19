import { useState } from 'react';
import CustomModal from '../../components/CustomModal';
import useProspectReducer from '../../store/ProspectReducer';

const RenderModalBody = ({
  handleInputChange,
  formData,
  handleSubmit,
  validationErrors,
}) => {
  return (
    <>
      <div className="modal-body">
        <div className="lead-form">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <div className="permInputs row ">
                <div className="col">
                  <div className="form-floating desig-inp">
                    <input
                      type="text"
                      className="form-control"
                      id="floatingName"
                      placeholder="Ronald"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                    <label for="floatingInput">
                      Name<span>*</span>
                    </label>
                  </div>
                  {validationErrors.name && (
                    <span className="error text-danger">
                      {validationErrors.name}
                    </span>
                  )}
                </div>
                <div className="col">
                  <div className="form-floating desc-input">
                    <input
                      type="text"
                      className="form-control"
                      id="floatingDesc"
                      placeholder="Company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                    />
                    <label for="floatingPassword">
                      Company<span>*</span>
                    </label>
                  </div>
                  {validationErrors.company && (
                    <span className="error text-danger">
                      {validationErrors.company}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="mb-3">
              <div className="permInputs row ">
                <div className="col">
                  <div className="form-floating desig-inp">
                    <input
                      type="email"
                      className="form-control"
                      id="floatingDesc"
                      placeholder="email@gmail.com"
                      value={formData.email}
                      name="email"
                      onChange={handleInputChange}
                    />
                    <label for="floatingPassword">
                      Email Address<span>*</span>
                    </label>
                  </div>
                  {validationErrors.email && (
                    <span className="error text-danger">
                      {validationErrors.email}
                    </span>
                  )}
                </div>
                <div className="col">
                  <div className="form-floating desig-inp">
                    <input
                      type="text"
                      className="form-control"
                      id="floatingName"
                      placeholder="+59647896541"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                    />
                    <label for="floatingInput">
                      Phone Number<span>*</span>
                    </label>
                  </div>
                  {validationErrors.phoneNumber && (
                    <span className="error text-danger">
                      {validationErrors.phoneNumber}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

const RenderModalHeader = () => {
  return (
    <h5 className="modal-title" id="createLeadModalLabel">
      Create Prospect
    </h5>
  );
};

const RenderModalFooter = ({ closeModal, handleSubmit, isLoading }) => {
  return (
    <div className="two-btn">
      <button
        type="button"
        onClick={closeModal}
        className="btn-common close"
        data-bs-dismiss="modal"
      >
        Close
      </button>
      <button
        type="submit"
        onClick={handleSubmit}
        className="save btn-common green-btn"
        data-bs-dismiss="modal"
      >
        {isLoading ? 'Loading...' : 'Save'}
      </button>
    </div>
  );
};

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const AddEditModal = ({ closeModal, show, Heading }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phoneNumber: '',
  });
  const [validationErrors, setValidationErrors] = useState({
    name: '',
    company: '',
    email: '',
    phoneNumber: '',
  });

  const createProspect = useProspectReducer((state) => state.createProspect);
  const isLoading = useProspectReducer((state) => state.isLoading);
  const successMessage = useProspectReducer((state) => state.successMessage);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Validation checks for each field as the user types
    let error = '';
    switch (name) {
      case 'name':
        error = value.trim() ? '' : 'Please enter a name.';
        break;
      case 'company':
        error = value.trim() ? '' : 'Please enter a company name.';
        break;
      case 'email':
        error = value.trim()
          ? isValidEmail(value.trim())
            ? ''
            : 'Please enter a valid email address.'
          : 'Please enter an email address.';
        break;
      case 'phoneNumber':
        const validPhoneNumber = /^[0-9+]*$/;
        error = value.match(validPhoneNumber)
          ? ''
          : 'Please enter a valid phone number (only digits and "+").';
        break;
      default:
        break;
    }

    // Update the form data and validation state
    setFormData({
      ...formData,
      [name]: value,
    });
    setValidationErrors({
      ...validationErrors,
      [name]: error,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let isValid = true;
    const newValidationErrors = { ...validationErrors };

    for (const key in formData) {
      const value = formData[key].trim();
      if (!value) {
        newValidationErrors[key] = `Please enter ${key}.`;
        isValid = false;
      } else {
        newValidationErrors[key] = '';
      }

      // Additional validation checks can be added here for each field if needed
      if (key === 'email' && value && !isValidEmail(value)) {
        newValidationErrors[key] = 'Please enter a valid email address.';
        isValid = false;
      }
    }

    // Update validation errors state
    setValidationErrors(newValidationErrors);

    if (!isValid) return;
    createProspect({ formData });
    if (!isLoading && successMessage) {
      closeModal();
      setFormData({ name: '', company: '', email: '', phoneNumber: '' });
    }
  };

  return (
    <CustomModal
      show={show}
      closeModal={closeModal}
      footer={
        <RenderModalFooter
          closeModal={closeModal}
          handleSubmit={handleSubmit}
          isLoading={isLoading}
        />
      }
      header={<RenderModalHeader />}
      body={
        <RenderModalBody
          handleInputChange={handleInputChange}
          formData={formData}
          handleSubmit={handleSubmit}
          validationErrors={validationErrors}
        />
      }
    />
  );
};

export default AddEditModal;
