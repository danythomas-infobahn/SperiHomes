import { useNavigate } from 'react-router-dom';
import '../../design/scss/profile.scss';
import { useState } from 'react';
import FirstNameIcon from '../../assets/images/first_name.svg';
import LastNameIcon from '../../assets/images/last_name.svg';
import EmailIcon from '../../assets/images/email_id.svg';
import CallIcon from '../../assets/images/call.svg';
import EditIcon from '../../assets/images/edit1.svg';
import EachDetail from './EachDetail';
import DummyPic from '../../assets/images/dummy.png';
import useAuthReducer from '../../store/AuthReducer';
import CommonSkeleton from '../../components/CommonSkeleton';

const Profile = () => {
  const navigate = useNavigate();

  const profileData = useAuthReducer((state) => state.profileData);
  const {
    firstName = '',
    lastName = '',
    email = '',
    phoneNumber = '',
    image,
  } = profileData ?? {};

  // State to track image loading
  const [isLoadingImage, setIsLoadingImage] = useState(true);

  const handleImageLoad = () => {
    setIsLoadingImage(false);
  };

  return (
    <div className="page-body">
      <div className="container-fluid">
        <div className="row">
          <div className="profile-sec">
            <div className="top-head">Profile</div>
            <div className="profile-inner">
              <div className="col-md-2 profile-pic">
                <div className="profile-img ">
                  {isLoadingImage && (
                    <CommonSkeleton height={150} borderRadius={100} />
                  )}
                  <img
                    src={image || DummyPic}
                    alt="profile-pic"
                    onLoad={handleImageLoad} // Handle image load event
                    style={{ display: isLoadingImage ? 'none' : 'block' }}
                  />
                </div>
              </div>
              <div className="profile-details col-md-9">
                <div className="row">
                  <div className="profile-name">
                    <EachDetail
                      icon={FirstNameIcon}
                      label="First Name"
                      value={firstName}
                    />
                    <EachDetail
                      icon={LastNameIcon}
                      label="Last Name"
                      value={lastName}
                    />
                    <EachDetail
                      disabled
                      icon={EmailIcon}
                      label="Email ID"
                      value={email}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="profile-name">
                    <EachDetail
                      icon={CallIcon}
                      label="Phone number"
                      value={phoneNumber}
                    />
                  </div>
                </div>
              </div>
              <div
                className="edit-sec col-md-1"
                type="button"
                onClick={() => navigate('/userprofile-edit')}
              >
                <div className="btn-common edit-btn">
                  <span>
                    <img src={EditIcon} alt="edit" />
                  </span>
                  <span>Edit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
