import CustomModal from '../../../components/CustomModal';

/* eslint-disable react/prop-types */
export function PermissionModal({ showModal, closeModal }) {
  const renderFooter = () => <div className="modal-footer">dfg</div>;

  const renderBody = () => <div className="modal-body">fd</div>;
  const renderHeader = () => (
    <div class="modal-header">
      <h1 class="modal-title fs-5" id="addpermissonModalLabel">
        Add Designation and Permission
      </h1>
      <button
        type="button"
        class="btn-close"
        data-bs-dismiss="modal"
        aria-label="Close"
      ></button>
    </div>
  );

  return (
    <CustomModal
      className="modal delete-conf-modal fade show"
      dialgName="modal-dialog modal-dialog-centered modal-dialog-scrollable"
      // createModal
      show={!!showModal}
      closeModal={() => closeModal(null)}
      body={renderBody()}
      footer={renderFooter()}
      header={renderHeader()}
    />
  );
}
