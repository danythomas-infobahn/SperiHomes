import { Link } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { SperiLogo, SperiLogoDark } from '../Authentication/svgIcons';
import backImg from '../../assets/images/back.svg';
import userName from '../../assets/images/icon-mail.svg';
import ForgotSuccessModal from './ForgotSuccessModal';
import useAuthReducer from '../../store/AuthReducer';

// validation
const schema = yup.object().shape({
  email: yup
    .string()
    .required('Email is required')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Invalid email format',
    ),
});

const ForgotPassword = () => {
  const [successModal, setSuccessModal] = useState(null);
  const { forgotUserPassword, forgetPwdLoader, forgetData } = useAuthReducer(
    (state) => state,
  );

  console.log('forgetData', forgetData?.token);

  // error handling
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleForgot = (data) => {
    forgotUserPassword({
      email: data?.email,
      modal: () => setSuccessModal(true),
    });
    console.log('submitted', data);
  };

  const handleReset = () => {
    reset(); // Reset the form fields
  };

  return (
    <>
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

                <h3 className="form-title mt-4 mb-3">Forgot password?</h3>
                <p>Enter your email address</p>

                <div className="inp-wrp mb-3">
                  <span className="inp_ico">
                    <img src={userName} alt="usr name" />
                  </span>
                  {/* <input
                  type="text"
                  className="form-control username"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                /> */}

                  <Controller
                    name="email"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <input
                        {...field}
                        type="email"
                        className="form-control username"
                        placeholder="Enter your email"
                      />
                    )}
                  />

                  {errors?.email && (
                    <span className="error-txt form-error">
                      {errors?.email?.message}
                    </span>
                  )}
                </div>

                <div className="inp-wrp mt-3">
                  <div className="row">
                    <div className="col">
                      <button
                        className="btn btn-outline btn-login"
                        type="button"
                        onClick={handleReset}
                      >
                        RESET
                      </button>
                    </div>
                    <div className="col">
                      <button
                        type="button"
                        className="btn btn-primary btn-login"
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal"
                        onClick={handleSubmit(handleForgot)}
                      >
                        {forgetPwdLoader ? (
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
                  </div>
                </div>

                <Link
                  to="/"
                  className="forgotpw backto mb-5 mt-4 text-center text-normal"
                >
                  <span className="ico me-2">
                    <img src={backImg} alt="" />
                  </span>
                  <span className="txt">Back to Login</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ForgotSuccessModal
        showModal={successModal}
        closeModal={() => setSuccessModal(false)}
      />
    </>
  );
};

export default ForgotPassword;
