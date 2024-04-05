import React, { useEffect, useState } from 'react';
import CustomModal from '../../../components/CustomModal';
import CommonExcelTable from '../../../components/CommonExcelTable';
import { formatXlsxContent } from '../../../utils/utils';
import useWorkerReducer from '../../../store/WorkerReducer';
import useProspectReducer from '../../../store/ProspectReducer';

const ExcelPreview = ({
  content,
  showModal,
  closeModal,
  errorCount,
  setErrorCount,
  setSuccessCount,
  successCount,
  selectedFile,
  selectedOption,
  setSelectedFile,
  setSelectedOption,
  setPreviewModal,
  importCallback,
}) => {
  const { uploadWorkers, isLoadingUpload } = useWorkerReducer((state) => state);
  const { uploadProspect, isLoadingUploadWorker } = useProspectReducer(
    (state) => state,
  );
  
  const [tableContent, setTableContent] = useState(content);

  const handleSave = (e) => {
    e.preventDefault();
    const formData = tableContent.slice(1).map((entry) => {
      const obj = {
        name: '',
        firstName: '',
        lastName: ' ',
        company: '',
        email: '',
        phoneNumber: '',
      };
      entry.map((item) => {
        const key = item?.key?.toLowerCase();
        const { value } = item;

        if (key?.includes('name')) {
          if (!obj.firstName) {
            obj.name = value;
            obj.firstName = value;
          } else {
            obj.lastName = value;
          }
        } else if (key?.includes('phone')) {
          obj.phoneNumber = value.toString();
        } else if (key === 'company') {
          obj.company = value;
        } else if (key === 'email') {
          obj.email = value;
        }
      });
      return obj;
    });

    if (selectedOption?.value && selectedFile) {
      //   formData.append('id', selectedOption?.value);
      //   formData.append('file', selectedFile);

      uploadWorkers({
        val: formData,
        id: selectedOption?.id,
        setFile: () => setSelectedFile(null),
        options: () => setSelectedOption({ id: null, name: '' }),
        getCall: () => importCallback(),
        previewModal: () => setPreviewModal(false),
      });
    }

    if (selectedFile) {
      // formData.append('id', selectedOption?.value);
      //   formData.append('file', selectedFile);

      uploadProspect({
        val: formData,
        id: selectedOption?.id,
        setFile: () => setSelectedFile(null),
        // options: () => setSelectedOption({ id: null, name: '' }),
        getCall: () => importCallback(),
        previewModal: () => setPreviewModal(false),
      });
    }
  };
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
      <CommonExcelTable
        content={content}
        setErrorCount={setErrorCount}
        setSuccessCount={setSuccessCount}
        tableContent={tableContent}
        setTableContent={setTableContent}
      />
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
      <button
        type="button"
        className="btn btn-primary"
        disabled={errorCount !== 0}
        onClick={handleSave}
      >
        Submit
        {isLoadingUploadWorker ? (
              <div
                className="ms-1"
                style={{ position: 'absolute', right: '40px' }}
                key="loader"
              >
                <div
                  className="spinner-border spinner-border-ico ico-white spinner-border-sm"
                  role="status"
                >
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) :  null }
      </button>
      {/* <button
        type="submit"
        className="save btn-common green-btn"
        // disabled={!excelContent}
        onClick={handleSave}
      >
        {isLoadingUpload || isLoadingUploadWorker ? (
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        ) : (
          'Submit'
        )}
      </button> */}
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
