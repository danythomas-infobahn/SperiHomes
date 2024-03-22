import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../../design/scss/profile.scss';
import UploadIcon from '../../assets/images/upload.svg';
import DummyPic from '../../assets/images/dummy.png';
import useAuthReducer from '../../store/AuthReducer';
import AddEditModal from '../../components/CommomForm';
import { formConfig } from './formConfig';
import CommonSkeleton from '../../components/CommonSkeleton';

const EditProfile = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { profileData, profileEditLoader, patchUserProfile, getUserProfile } =
    useAuthReducer((state) => state);

  const [image, setImage] = useState(null);
  const [isLoadingImage, setIsLoadingImage] = useState(true);
  const [showDummyImage, setShowDummyImage] = useState(false);

  const closeModal = () => navigate('/userprofile');

  const actionCallback = () => {
    closeModal();
    getUserProfile();
  };

  const handleFileChange = (event) => {
    const file = event?.target?.files[0];
    setImage(file);
    setShowDummyImage(false); // Reset showDummyImage when a new image is selected
  };

  const handleRemoveImage = () => {
    setImage(null); // Set image to null
    setShowDummyImage(true); // Show dummy image
  };

  const handleImageLoad = () => {
    setIsLoadingImage(false);
  };

  const handlePatch = (values) => {
    const { value } = values;
    const formDataToSend = new FormData();
    formDataToSend.append('firstName', value.firstName);
    formDataToSend.append('lastName', value.lastName);
    formDataToSend.append('phoneNumber', value.phoneNumber);

    if (image) {
      formDataToSend.append('image', image);
    } else if (showDummyImage) {
      formDataToSend.append('image', ''); // Set image to empty string
    }

    patchUserProfile({ value: formDataToSend, cb: actionCallback });
  };

  return (
    <div className="page-body">
      <div className="container-fluid">
        <div className="row">
          <div className="profile-sec">
            <div className="top-head">Profile</div>
            <div className="profile-inner">
              <div className="col-md-2">
                <div className="profile-img">
                  {isLoadingImage && (
                    <CommonSkeleton height={150} borderRadius={100} />
                  )}

                  <img
                    src={
                      showDummyImage
                        ? DummyPic
                        : image
                          ? URL.createObjectURL(image)
                          : profileData?.image || DummyPic
                    }
                    alt="Profile"
                    id="profile-picture"
                    onLoad={handleImageLoad}
                    style={{ display: isLoadingImage ? 'none' : 'block' }}
                  />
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
                {(profileData?.image || image) && (
                  <div className="d-flex w-100">
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="btn btn-sm btn-secondary mx-auto btn-removeImg"
                    >
                      Remove Image
                    </button>
                  </div>
                )}
              </div>
              <div className="profile-details col-md-10">
                <AddEditModal
                  isLoading={profileEditLoader}
                  groupInputBy={3}
                  needModal={false}
                  show={pathname === '/userprofile-edit'}
                  formConfig={formConfig}
                  handlePatch={handlePatch}
                  editData={profileData}
                  closeModal={closeModal}
                  profileClassName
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
