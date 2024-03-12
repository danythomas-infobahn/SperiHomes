/* eslint-disable react/prop-types */
import resetImg from '../../assets/images/reset-passwd.svg';
import CustomModal from '../../components/CustomModal';
import '../../design/scss/modal-designs.scss';

const ForgotSuccessModal = ({ showModal, closeModal }) => {
  console.log('successModal', showModal, closeModal);

  const renderBody = () => (
    <div className="modal-body">
      <div className="row">
        <div className="col d-flex pb-5">
          <img src={resetImg} alt="" className="m-auto img-fluid" />
        </div>
      </div>

      <h5 className="modal-title text-center">Password Reset Email Sent</h5>
      <p className="text-center mb-0 mt-3">
        Please Check Your Email to find your Password Reset Link.
      </p>
    </div>
  );

  const renderFooter = () => (
    <div className="modal-footer justify-content-center">
      <button type="button" className="btn btn-primary" onClick={closeModal}>
        Okay
      </button>
    </div>
  );

  const renderHeader = () => (
    <div className="modal-header">
      {/* <button
        type="button"
        className="btn-close"
        data-bs-dismiss="modal"
        aria-label="Close"
        onClick={closeModal}
      /> */}
    </div>
  );

  return (
    <CustomModal
      className={`modal fade ${showModal ? 'show' : ''}`}
      dialgName="modal-dialog custom-mod modal-lg modal-dialog-centered"
      bodyClassname="modal-content"
      show={showModal}
      closeModal={closeModal}
      body={renderBody()}
      header={renderHeader()}
      footer={renderFooter()}
    />
  );
};

export default ForgotSuccessModal;
