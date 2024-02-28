import { useNavigate } from 'react-router-dom';
import '../../design/scss/profile.scss';
import FirstNameIcon from '../../assets/images/first_name.svg';
import LastNameIcon from '../../assets/images/last_name.svg';
import EmailIcon from '../../assets/images/email_id.svg';
import CallIcon from '../../assets/images/call.svg';
import EditIcon from '../../assets/images/edit1.svg';
import EachDetail from './EachDetail';
import DummyPic from '../../assets/images/Profile-pic.png';
import useAuthReducer from '../../store/AuthReducer';

const Profile = () => {
  const navigate = useNavigate();

  const profileData = useAuthReducer((state) => state.profileData);
  const {
    firstName = '',
    lastName = '',
    email = '',
    phoneNumber = '',
  } = profileData ?? {};
  return (
    <div className="page-body">
      <div className="container-fluid">
        <div className="row">
          <div className="profile-sec">
            <div className="top-head">Profile</div>
            <div className="profile-inner">
              <div className="col-md-2 profile-pic">
                <div className="profile-img ">
                  <img src={profileData?.image || DummyPic} alt="profile-pic" />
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
