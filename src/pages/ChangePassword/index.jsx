import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../../design/scss/profile.scss';
import useUserReducer from '../../store/User';
import { EyeCloseIcon, EyeOpenIcon } from '../Authentication/svgIcons';

const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const changePassword = useUserReducer((state) => state.changePassword);
  const isLoading = useUserReducer((state) => state.isLoading);
  const navigate = useNavigate();

  const [passwordVisibility, setPasswordVisibility] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const handleChange = (name, value) => {
    switch (name) {
      case 'currentPassword':
        setCurrentPassword(value);
        setErrorMessage((prevState) => ({
          ...prevState,
          currentPassword: value ? '' : 'Please enter your current password.',
        }));
        break;
      case 'newPassword':
        setNewPassword(value);
        if (!/^[a-zA-Z0-9]+$/.test(value) && !!value?.trim())
          return setErrorMessage((prevState) => ({
            ...prevState,
            newPassword: 'Password must be alphanumerical',
          }));

        setErrorMessage((prevState) => ({
          ...prevState,
          newPassword: value ? '' : 'Please enter your new password.',
        }));
        break;
      case 'confirmPassword':
        setConfirmPassword(value);
        setErrorMessage((prevState) => ({
          ...prevState,
          confirmPassword: value
            ? value === newPassword
              ? ''
              : 'New password and confirm password do not match.'
            : 'Please confirm your new password.',
        }));
        break;
      default:
        break;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const errors = {};
    if (!currentPassword) {
      errors.currentPassword = 'Please enter your current password.';
    }
    if (!newPassword) {
      errors.newPassword = 'Please enter your new password.';
    }
    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your new password.';
    } else if (confirmPassword !== newPassword) {
      errors.confirmPassword =
        'New password and confirm password do not match.';
    }

    if (Object.keys(errors).length === 0) {
      changePassword({ currentPassword, newPassword });
      if (!isLoading) {
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } else {
      setErrorMessage(errors);
    }
  };
  const togglePasswordVisibility = (key) =>
    setPasswordVisibility({
      ...passwordVisibility,
      [key]: !passwordVisibility[key],
    });

  const renderPasswordVisibility = (isVisible) => {
    if (isVisible)
      return (
        <div className="eye-icon show">
          <EyeOpenIcon />
        </div>
      );
    return (
      <div className="eye-icon">
        <EyeCloseIcon />
      </div>
    );
  };

  return (
    <div className="page-body">
      <div className="container-fluid">
        <div className="row">
          <div className="profile-sec">
            <div className="top-head">Change Password</div>
            <div className="profile-inner change-password">
              <div className="col-md-12">
                <div className="lead-form">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <div className="row">
                        <div className="col-xl-4">
                          <div className="form-floating desig-inp">
                            <input
                              type={
                                passwordVisibility.currentPassword
                                  ? 'text'
                                  : 'password'
                              }
                              className="form-control"
                              id="floatingName"
                              placeholder="password"
                              value={currentPassword}
                              onChange={(e) =>
                                handleChange('currentPassword', e.target.value)
                              }
                            />
                            <span
                              type="button"
                              onClick={() =>
                                togglePasswordVisibility('currentPassword')
                              }
                              className="input-group-text"
                            >
                              {renderPasswordVisibility(
                                passwordVisibility.currentPassword,
                              )}
                            </span>
                            <label htmlFor="floatingInput">
                              Current Password
                              <span className="text-danger">*</span>
                            </label>
                            {errorMessage.currentPassword && (
                              <span className="error text-danger">
                                {errorMessage.currentPassword}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="col-xl-4">
                          <div className="form-floating desc-input">
                            <input
                              type={
                                passwordVisibility.newPassword
                                  ? 'text'
                                  : 'password'
                              }
                              className="form-control"
                              id="floatingDesc"
                              placeholder="password"
                              value={newPassword}
                              onChange={(e) =>
                                handleChange('newPassword', e.target.value)
                              }
                            />
                            <span
                              type="button"
                              onClick={() =>
                                togglePasswordVisibility('newPassword')
                              }
                              className="input-group-text"
                            >
                              {renderPasswordVisibility(
                                passwordVisibility.newPassword,
                              )}
                            </span>
                            <label htmlFor="floatingPassword">
                              New Password
                              <span className="text-danger">*</span>
                            </label>
                            {errorMessage.newPassword && (
                              <span className="error text-danger">
                                {errorMessage.newPassword}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="col-xl-4">
                          <div className="form-floating desc-input">
                            <input
                              type={
                                passwordVisibility.confirmPassword
                                  ? 'text'
                                  : 'password'
                              }
                              className="form-control"
                              id="floatingpas"
                              placeholder="password"
                              value={confirmPassword}
                              onChange={(e) =>
                                handleChange('confirmPassword', e.target.value)
                              }
                            />
                            <span
                              type="button"
                              onClick={() =>
                                togglePasswordVisibility('confirmPassword')
                              }
                              className="input-group-text"
                            >
                              {renderPasswordVisibility(
                                passwordVisibility.confirmPassword,
                              )}
                            </span>
                            <label htmlFor="floatingPassword">
                              Confirm Password
                              <span className="text-danger">*</span>
                            </label>
                            {errorMessage.confirmPassword && (
                              <span className="error text-danger">
                                {errorMessage.confirmPassword}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="two-btn change-btn">
                      <button
                        type="button"
                        onClick={() => navigate('/userprofile')}
                        className="btn-common close "
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="save btn-common green-btn"
                      >
                        {isLoading ? 'Loading' : 'Submit'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
