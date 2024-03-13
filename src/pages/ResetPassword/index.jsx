import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate, useParams } from 'react-router-dom';
import passwd from '../../assets/images/icon-lock.svg';
import {
  EyeCloseIcon,
  EyeOpenIcon,
  SperiLogo,
  SperiLogoDark,
} from '../Authentication/svgIcons';
import backImg from '../../assets/images/back.svg';
import useAuthReducer from '../../store/AuthReducer';

// validation
const schema = yup.object().shape({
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
      'not-same-as-username',
      'The password cannot be the same as the username',
      function (value) {
        const { username } = this.parent;
        return value !== username;
      },
    ),
  confirmPassword: yup
    .string()
    .trim()
    .required('Confirm Password is required')
    .oneOf([yup.ref('newPassword'), null], 'Passwords must match'),
});

const ResetPassword = () => {
  const [newPasswordVisible, setnewPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setconfirmPasswordVisible] = useState(false);

  const { resetUserPassword, resetPwdLoader, successMessageReset } =
    useAuthReducer((state) => state);
  const { accessToken } = useParams();

  // error handling
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onResetLogin = (data) => {
    resetUserPassword({
      token: accessToken,
      password: data?.newPassword,
    });
  };

  const navigate = useNavigate();

  // navigate to login
  useEffect(() => {
    if (successMessageReset) {
      navigate('/');
    }
  }, [successMessageReset]);

  return (
    <div className="login-wrp">
      <div className="container login-container">
        <div className="row">
          <div className="col-lg-6">
            <div className="branding-wrp">
              <div className="logo">
                <SperiLogo />
              </div>

              <div className="txt">
                <h2 className="loginTitle">
                  <span>Create your</span>
                  Dream Home
                </h2>
                <p className="loginDesc">
                  Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                  diam nonumy eirmod tempor invidunt.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="signup-wrp reset-pw">
              <div className="logo">
                <SperiLogoDark />
              </div>

              <h3 className="form-title mt-4 mb-3">Reset Password</h3>

              <div className="inp-wrp mb-3">
                <span className="inp_ico">
                  <img src={passwd} alt="pw" />
                </span>

                <Controller
                  name="newPassword"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <input
                      {...field}
                      type={newPasswordVisible ? 'text' : 'password'}
                      className="form-control passw"
                      placeholder="New Password"
                    />
                  )}
                />

                {errors?.newPassword && (
                  <span className="error-txt form-error">
                    {errors?.newPassword?.message}
                  </span>
                )}

                <button
                  onClick={() => setnewPasswordVisible(!newPasswordVisible)}
                  type="button"
                  className={newPasswordVisible ? 'eye-icon show' : 'eye-icon'}
                >
                  {!newPasswordVisible ? <EyeCloseIcon /> : <EyeOpenIcon />}
                </button>
              </div>

              <div className="inp-wrp mb-3">
                <span className="inp_ico">
                  <img src={passwd} alt="pw" />
                </span>

                <Controller
                  name="confirmPassword"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <input
                      {...field}
                      type={confirmPasswordVisible ? 'text' : 'password'}
                      className="form-control passw"
                      placeholder="Confirm Password"
                    />
                  )}
                />

                {errors?.confirmPassword && (
                  <span className="error-txt form-error">
                    {errors?.confirmPassword?.message}
                  </span>
                )}

                <button
                  onClick={() =>
                    setconfirmPasswordVisible(!confirmPasswordVisible)
                  }
                  type="button"
                  className={
                    confirmPasswordVisible ? 'eye-icon show' : 'eye-icon'
                  }
                >
                  {!confirmPasswordVisible ? <EyeCloseIcon /> : <EyeOpenIcon />}
                </button>
              </div>

              <div className="inp-wrp mt-3">
                <button
                  className="btn btn-primary btn-login"
                  type="button"
                  onClick={handleSubmit(onResetLogin)}
                >
                  {resetPwdLoader ? (
                    <div
                      className="spinner-border spinner-border-sm"
                      role="status"
                    >
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  ) : (
                    'Submit'
                  )}
                </button>
              </div>

              <Link
                to="/"
                className="forgotpw backto mb-5 text-center text-normal"
              >
                <span className="ico me-2">
                  <img src={backImg} alt="" />
                </span>
                <span className="txt"> Back to Login</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
