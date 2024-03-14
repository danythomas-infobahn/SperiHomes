import React from "react";
import CustomModal from "../../../components/CustomModal";
import CommonExcelTable from "../../../components/CommonExcelTable";
import { formatXlsxContent } from "../../../utils/utils";

const ExcelPreview = ({
  content,
  showModal,
  closeModal,
  errorCount,
  setErrorCount,
  setSuccessCount,
  successCount
}) => {
  const renderHeader = () => (  
    <>
      <h1 className="modal-title fs-5" id="exampleModalLabel">
        Import
      </h1>

      <div className="stats">
        <p className="stats-txt error">
          Error: <span className="count">{errorCount}</span>
        </p>
        <p className="stats-txt success">
          Success: <span className="count">{successCount}</span>
        </p>
      </div>
    </>
  );
  const renderBody = () => (
    <div className="modal-body">
      <CommonExcelTable content={content} setErrorCount={setErrorCount} setSuccessCount={setSuccessCount} />
    </div>
  );

  const renderFooter = () => (
    <div className="modal-footer">
      <button
        type="button"
        className="btn btn-secondary"
        data-bs-dismiss="modal"
        onClick={closeModal}
      >
        Cancel
      </button>
      <button type="button" className="btn btn-primary" disabled={errorCount !== 0}>
        Submit
      </button>
    </div>
  );

  return (
    <CustomModal
      className="modal fade show"
      dialgName="modal-dialog modal-dialog-importedit modal-dialog-centered modal-dialog-scrollable"
      bodyClassname="modal-content"
      show={showModal}
      closeModal={closeModal}
      body={renderBody()}
      header={renderHeader()}
      footer={renderFooter()}
    />
  );
};

export default ExcelPreview;
