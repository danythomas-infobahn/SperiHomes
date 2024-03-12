import { SperiLogo, SperiLogoDark } from '../Authentication/svgIcons';
import passwd from '../../assets/images/icon-lock.svg';
import backImg from '../../assets/images/back.svg';
import { Link } from 'react-router-dom';

const ResetPassword = () => {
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
                <input
                  type="text"
                  className="form-control passw"
                  placeholder="New Password"
                />
              </div>

              <div className="inp-wrp mb-3">
                <span className="inp_ico">
                  <img src={passwd} alt="pw" />
                </span>
                <input
                  type="text"
                  className="form-control passw"
                  placeholder="Confirm Password"
                />
              </div>

              <div className="inp-wrp mt-3">
                <button className="btn btn-primary btn-login" type="button">
                  LOGIN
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
