import { useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import '../../design/scss/login.scss';
import {
  SperiLogo,
  GoogleIcon,
  SperiLogoDark,
  EyeCloseIcon,
  EyeOpenIcon,
} from './svgIcons';
import useAlertReducer from '../../store/AlertReducer';
import useAuthReducer from '../../store/AuthReducer';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [togglePasswordVisibility, setTogglePasswordVisibility] =
    useState(false);
  const login = useAuthReducer((state) => state.login);
  const googleLogin = useAuthReducer((state) => state.googleLogin);
  const isLoginLoading = useAuthReducer((state) => state.isLoginLoading);
  const error = useAlertReducer((state) => state.error);

  const handleLogin = () => {
    if (!email || !password) {
      error('Please enter both email and password');
      return;
    }
    login({ email, password });
  };

  // Google login functionality
  const signInWithGoogle = useGoogleLogin({
    onSuccess: ({ access_token, token_type }) => {
      googleLogin({
        token: { access_token },
        tokenType: token_type,
      });
    },
    onError: () => error('An error occurred during Google login'),
  });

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
            <div className="signup-wrp">
              <div className="logo">
                <SperiLogoDark />
              </div>

              <h3 className="form-title">Login Now</h3>
              <p className="form-desc">
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                diam nonumy eirmod tempor invidunt.
              </p>

              <div className="inp-wrp">
                <input
                  type="text"
                  className="form-control username"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="inp-wrp mb-3">
                <input
                  type={togglePasswordVisibility ? 'text' : 'password'}
                  className="form-control passw"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  onClick={() =>
                    setTogglePasswordVisibility(!togglePasswordVisibility)
                  }
                  type="button"
                  className={
                    togglePasswordVisibility ? 'eye-icon show' : 'eye-icon'
                  }
                >
                  {!togglePasswordVisibility ? (
                    <EyeCloseIcon />
                  ) : (
                    <EyeOpenIcon />
                  )}
                </button>
              </div>
              <a href="# " className="forgotpw mb-5">
                Forgot Password ?
              </a>

              <div className="inp-wrp">
                <button
                  type="button"
                  className="btn btn-primary btn-login"
                  onClick={handleLogin}
                >
                  {isLoginLoading ? (
                    <div
                      className="spinner-border spinner-border-sm"
                      role="status"
                    >
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  ) : (
                    'LOGIN'
                  )}
                </button>
              </div>

              <div className="inp-wrp">
                <button
                  type="button"
                  className="btn btn-outline  btn-login"
                  onClick={signInWithGoogle}
                >
                  <span className="pe-2">
                    <GoogleIcon />
                  </span>
                  <span>LOGIN WITH GOOGLE</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
