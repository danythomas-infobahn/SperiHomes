import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../../design/scss/profile.scss';
import UploadIcon from '../../assets/images/upload.svg';
import useAuthReducer from '../../store/AuthReducer';
import AddEditModal from '../../components/CommomForm';
import { formConfig } from './formConfig';

const EditProfile = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { profileData, profileEditLoader, patchUserProfile } = useAuthReducer(
    (state) => state,
  );

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    photo: null,
  });

  console.log(' formData.photo', formData.photo);

  useEffect(() => {
    if (profileData) setFormData(profileData);
  }, [profileData]);

  const closeModal = () => navigate('/userprofile');

  const actionCallback = () => closeModal();

  const handleFileChange = (event) => {
    const file = event?.target?.files[0];
    console.log('Selected image:', file);

    setFormData((prevFormData) => ({
      ...prevFormData,
      photo: file,
    }));
  };

  const handlePatch = () => {
    const formDataToSend = new FormData();
    formDataToSend.append('firstName', formData.firstName);
    formDataToSend.append('lastName', formData.lastName);
    formDataToSend.append('phoneNumber', formData.phoneNumber);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('photo', formData.photo);
    console.log('photo', formData.photo);

    console.log('formDataToSend:', [...formDataToSend]);

    patchUserProfile({ value: formDataToSend, cb: actionCallback });
  };

  // const handlePatch = ({ value }) => {
  //   patchUserProfile({ value, cb: actionCallback });
  // };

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

                  <input
                    type="file"
                    id="file-input"
                    className="file-input"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>
              </div>
              <div className="profile-details col-md-10">
                <AddEditModal
                  isLoading={profileEditLoader}
                  groupInputBy={3}
                  needModal={false}
                  show={pathname === '/userprofile-edit'}
                  formConfig={formConfig}
                  handlePatch={handlePatch}
                  editData={formData}
                  closeModal={closeModal}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
