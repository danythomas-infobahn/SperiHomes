import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../../design/scss/profile.scss';
import UploadIcon from '../../assets/images/upload.svg';
import EachInputField from './EachInputField';
import useAuthReducer from '../../store/AuthReducer';

const EditProfile = () => {
  const profileData = useAuthReducer((state) => state.profileData);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    if (profileData) {
      const {
        firstName = '',
        lastName = '',
        email = '',
        phoneNumber = '',
      } = profileData;
      setFormData({ firstName, lastName, email, phoneNumber });
    }
  }, [profileData]);

  return (
    <div className="page-body">
      <div className="container-fluid">
        <div className="row">
          <div className="profile-sec">
            <div className="top-head">Profile</div>
            <div className="profile-inner">
              <div className="col-md-2">
                <div className="profile-img">
                  <div>
                    <img src="" alt=" " id="profile-picture" />
                  </div>
                  <label htmlFor="file-input" className="camera-icon">
                    <img src={UploadIcon} alt="camera" />
                  </label>
                  {/* <input
                    type="file"
                    id="file-input"
                    className="file-input"
                    accept="image/*"
                  /> */}
                </div>
              </div>
              <div className="profile-details col-md-10">
                <div className="lead-form">
                  <form action="#">
                    <div className="mb-sm-2 mb-lg-5">
                      <div className="permInputs row ">
                        <EachInputField
                          handleChange={handleChange}
                          label="First Name"
                          fieldKey="firstName"
                          value={formData.firstName}
                        />

                        <EachInputField
                          handleChange={handleChange}
                          label="Last Name"
                          fieldKey="lastName"
                          value={formData.lastName}
                        />

                        <EachInputField
                          handleChange={handleChange}
                          label="Email ID"
                          fieldKey="email"
                          value={formData.email}
                        />
                      </div>
                    </div>
                    <div className="mb-sm-2 mb-lg-5">
                      <div className="permInputs row ">
                        <EachInputField
                          handleChange={handleChange}
                          label="Phone Number"
                          fieldKey="phoneNumber"
                          value={formData.phoneNumber}
                        />
                      </div>
                    </div>
                    <div className="two-btn ">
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

export default EditProfile;
