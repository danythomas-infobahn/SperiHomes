import CustomModal from '../../components/CustomModal';

const RenderModalBody = () => {
  return (
    <>
      <div className="modal-body">
        <div className="lead-form">
          <form action="#">
            <div className="mb-3">
              <div className="permInputs row ">
                <div className="col">
                  <div className="form-floating desig-inp">
                    <input
                      type="text"
                      className="form-control"
                      id="floatingName"
                      placeholder="Ronald"
                    />
                    <label for="floatingInput">
                      First Name<span>*</span>
                    </label>
                  </div>
                </div>
                <div className="col">
                  <div className="form-floating desc-input">
                    <input
                      type="text"
                      className="form-control"
                      id="floatingDesc"
                      placeholder="Cooper"
                    />
                    <label for="floatingPassword">
                      Last Name<span>*</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <div className="permInputs row ">
                <div className="col">
                  <div className="form-floating desig-inp">
                    <input
                      type="text"
                      className="form-control"
                      id="floatingDesc"
                      placeholder="compan"
                    />
                    <label for="floatingPassword">
                      Company<span>*</span>
                    </label>
                  </div>
                </div>
                <div className="col">
                  <div className="form-floating desig-inp">
                    <input
                      type="text"
                      className="form-control"
                      id="floatingName"
                      placeholder="email@gmail.com"
                    />
                    <label for="floatingInput">
                      Email Address<span>*</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <div className="permInputs row ">
                <div className="col">
                  <div className="form-floating desig-inp">
                    <input
                      type="text"
                      className="form-control"
                      id="floatingDesc"
                      placeholder="123456"
                    />
                    <label for="floatingPassword">
                      phone<span>*</span>
                    </label>
                  </div>
                </div>
                <div className="col"></div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

const RenderModalHeader = () => {
  return (
    <h5 className="modal-title" id="createLeadModalLabel">
      Create Worker
    </h5>
  );
};

const RenderModalFooter = ({ closeModal }) => {
  return (
    <div className="two-btn">
      <button
        type="button"
        onClick={closeModal}
        className="btn-common close "
        data-bs-dismiss="modal"
      >
        Close
      </button>
      <button
        type="submit"
        className="save btn-common green-btn"
        data-bs-dismiss="modal"
      >
        Save
      </button>
    </div>
  );
};

const AddEditModal = ({ closeModal, show, Heading }) => {
  return (
    <CustomModal
      show={show}
      closeModal={closeModal}
      footer={<RenderModalFooter closeModal={closeModal} />}
      header={<RenderModalHeader />}
      body={
        <RenderModalBody
          // isLoading={patchedLoader}
          // handlePatch={handlePatch}
          // customerData={EditData}
          closeModal={closeModal}
        />
      }
    />
  );
};

export default AddEditModal;
