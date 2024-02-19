import { useState } from 'react';
import '../../design/scss/profile.scss';
import useUserReducer from '../../store/User';
import { Link, useNavigate } from 'react-router-dom';

const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const changePassword = useUserReducer((state) => state.changePassword);
  dsa;
  const isLoading = useUserReducer((state) => state.isLoading);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      setErrorMessage('Please fill in all fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage('New password and confirm password do not match.');
      return;
    }
    changePassword({ currentPassword, newPassword });
    if (!isLoading) {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };
  return (
    <div className="page-body">
      <div className="container-fluid">
        <div className="row">
          <div className="profile-sec">
            <div className="top-head">Change Password</div>
            <div className="profile-inner">
              <div className="col-md-12">
                <div className="lead-form">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <div className="permInputs row ">
                        <div className="col">
                          <div className="form-floating desig-inp">
                            <input
                              type="password"
                              className="form-control"
                              id="floatingName"
                              placeholder="password"
                              value={currentPassword}
                              onChange={(e) =>
                                setCurrentPassword(e.target.value)
                              }
                            />
                            <label for="floatingInput">Current Password</label>
                          </div>
                        </div>
                        <div className="col">
                          <div className="form-floating desc-input">
                            <input
                              type="password"
                              className="form-control"
                              id="floatingDesc"
                              placeholder="password"
                              value={newPassword}
                              onChange={(e) => setNewPassword(e.target.value)}
                            />
                            <label for="floatingPassword">New Password</label>
                          </div>
                        </div>
                        <div className="col">
                          <div className="form-floating desc-input">
                            <input
                              type="password"
                              className="form-control"
                              id="floatingpas"
                              placeholder="password"
                              value={confirmPassword}
                              onChange={(e) =>
                                setConfirmPassword(e.target.value)
                              }
                            />
                            <label for="floatingPassword">
                              Confirm Password
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="two-btn">
                      <button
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
