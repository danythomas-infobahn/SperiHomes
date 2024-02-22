import PropTypes from 'prop-types';
import DeleteConfirmIcon from '../assets/images/dlete.svg';
import '../design/scss/modal-designs.scss';
import '../design/scss/prospect-modal.scss';
import CustomModal from './CustomModal';

const DeleteConfirmationModal = ({ onCancel, onConfirm, deleteText, show }) => {
  return (
    <CustomModal
      className="modal change-pass fade employee-modal"
      show={show}
      closeModal={onCancel}
      body={
        <div className="modal-body">
          <div className="profile-img">
            <img src={DeleteConfirmIcon} alt="sign" />
          </div>
          <div className="popup-title">{deleteText}</div>
          <div className="two-btn logout-btn">
            <button
              type="submit"
              className="btn-common close"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="save btn-common green-btn"
              onClick={onConfirm}
            >
              Confirm
            </button>
          </div>
        </div>
      }
    />
  );
};

DeleteConfirmationModal.propTypes = {
  onCancel: PropTypes.func,
  onConfirm: PropTypes.func,
  deleteText: PropTypes.string,
  show: PropTypes.bool,
};

export default DeleteConfirmationModal;
