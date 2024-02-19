import '../../design/scss/profile.scss';

const ChangePassword = () => {
  return (
    <div className="page-body">
      <div className="container-fluid">
        <div className="row">
          <div className="profile-sec">
            <div className="top-head">Change Password</div>
            <div className="profile-inner">
              <div className="col-md-12">
                <div className="lead-form">
                  <form action="#">
                    <div className="mb-3">
                      <div className="permInputs row ">
                        <div className="col">
                          <div className="form-floating desig-inp">
                            <input
                              type="password"
                              className="form-control"
                              id="floatingName"
                              placeholder="password"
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
                            />
                            <label for="floatingPassword">
                              Confirm Password
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="two-btn">
                      <button type="submit" className="btn-common close ">
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="save btn-common green-btn"
                      >
                        Submit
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
