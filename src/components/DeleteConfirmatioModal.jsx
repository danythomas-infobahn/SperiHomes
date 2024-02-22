import PropTypes from 'prop-types';
import DeleteConfirmIcon from '../assets/images/dlete.svg';
import DeleteIcon from '../assets/images/delete.svg';

const DeleteConfirmatioModal = ({ onCancel, onConfirm, deleteText }) => {
  return (
    <>
      <button className="btn btn-action delete" type="button">
        <img src={DeleteIcon} alt="delete" />
      </button>

      <div className="modal change-pass fade employee-modal">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <button type="button" className="btn-close" />
            </div>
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
          </div>
        </div>
      </div>
    </>
  );
};

DeleteConfirmatioModal.propTypes = {
  onCancel: PropTypes.func,
  onConfirm: PropTypes.func,
  deleteText: PropTypes.string,
};

export default DeleteConfirmatioModal;
