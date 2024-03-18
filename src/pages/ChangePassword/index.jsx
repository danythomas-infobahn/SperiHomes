import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import '../../design/scss/profile.scss';
import useUserReducer from '../../store/User';
import { EyeCloseIcon, EyeOpenIcon } from '../Authentication/svgIcons';

// validation
const schema = yup.object().shape({
  currentPassword: yup.string().required('Current Password is required'),
  newPassword: yup
    .string()
    .trim()
    .required('New Password is required')
    .min(8, 'Must contain at least 8 characters')
    .matches(/[A-Z]/, 'Must contain at least one upper case letter')
    .matches(/[a-z]/, 'Must contain at least one lower case letter')
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      'Must contain at least one special character',
    )
    .test(
      'not-same-as-current',
      'New password cannot be the same as current password',
      function (value) {
        const { currentPassword } = this.parent;
        return value !== currentPassword;
      },
    ),
  confirmPassword: yup
    .string()
    .trim()
    .required('Confirm Password is required')
    .oneOf([yup.ref('newPassword'), null], 'Passwords must match'),
});
const ChangePassword = () => {
  const changePassword = useUserReducer((state) => state.changePassword);
  const isLoading = useUserReducer((state) => state.isLoading);
  const navigate = useNavigate();

  const [passwordVisibility, setPasswordVisibility] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  // error handling
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handlePasswordSubmit = (data) => {
    if (data) {
      const currentPassword = data?.currentPassword;
      const newPassword = data?.newPassword;
      changePassword({ currentPassword, newPassword });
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
                  <form onSubmit={handleSubmit(handlePasswordSubmit)}>
                    <div className="mb-3">
                      <div className="row">
                        <div className="col-xl-4">
                          <div className="form-floating desig-inp">
                            <Controller
                              name="currentPassword"
                              control={control}
                              defaultValue=""
                              render={({ field }) => (
                                <input
                                  {...field}
                                  type={
                                    passwordVisibility.currentPassword
                                      ? 'text'
                                      : 'password'
                                  }
                                  className="form-control"
                                  id="floatingName"
                                  placeholder="password"
                                />
                              )}
                            />

                            {/* <input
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
                            /> */}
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

                            {errors?.currentPassword && (
                              <span className="error text-danger">
                                {errors?.currentPassword?.message}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="col-xl-4">
                          <div className="form-floating desc-input">
                            <Controller
                              name="newPassword"
                              control={control}
                              defaultValue=""
                              render={({ field }) => (
                                <input
                                  {...field}
                                  type={
                                    passwordVisibility.newPassword
                                      ? 'text'
                                      : 'password'
                                  }
                                  className="form-control"
                                  id="floatingDesc"
                                  placeholder="password"
                                />
                              )}
                            />
                            {/* <input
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
                            /> */}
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
                            {errors?.newPassword && (
                              <span className="error text-danger">
                                {errors?.newPassword?.message}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="col-xl-4">
                          <div className="form-floating desc-input">
                            <Controller
                              name="confirmPassword"
                              control={control}
                              defaultValue=""
                              render={({ field }) => (
                                <input
                                  {...field}
                                  type={
                                    passwordVisibility.confirmPassword
                                      ? 'text'
                                      : 'password'
                                  }
                                  className="form-control"
                                  id="floatingpas"
                                  placeholder="password"
                                />
                              )}
                            />
                            {/* <input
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
                            /> */}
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
                            {errors?.confirmPassword && (
                              <span className="error text-danger">
                                {errors?.confirmPassword?.message}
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
