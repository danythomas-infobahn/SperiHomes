import React, { useEffect, useState } from 'react';
import CustomModal from '../../../components/CustomModal';
import ExcelPreview from './ExcelPreview';
import * as XLSX from 'xlsx';
import { downloadSampleXLSX, formatXlsxContent } from '../../../utils/utils';
// C:\Users\gopik_tb967pj\Desktop\Work\spericorn-homes-fe\src\assets\images\SamplePDF\prospect.xlsx

const ImportModal = ({
  showModal,
  closeModal,
  importCallback,
  selectedFile,
  setSelectedFile,
}) => {
  const [excelContent, setExcelContent] = useState(null);
  const [previewModal, setPreviewModal] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const [successCount, setSuccessCount] = useState(0);
  const [loading, setLoading] = useState(false);
  console.log('loading', loading);

  useEffect(() => {
    if (!previewModal) setLoading(false);
  }, [previewModal]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);

    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const excelContent = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        const headers = XLSX.utils.sheet_to_json(worksheet, { header: 1 })[0];

        const excelInput = excelContent.map((each) =>
          each.map((i) => ({
            value: i,
          })),
        );

        setExcelContent(
          formatXlsxContent({ excelInput, setErrorCount, setSuccessCount }),
        );
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const renderBody = () => (
    <div className="modal-body">
      <div className="lead-form">
        {/* <div className="mb-lg-3 mb-sm-0">
            <div className="permInputs row ">
              <div className="col">
                <div className="form-floating form-floating1 desig-inp">
                  <select className="form-select" id="floatingName">
                    <option value="1">Option 1</option>
                    <option value="2">Option 2</option>
                    <option value="3">Option 3</option>
                  </select>
                  <label htmlFor="floatingName">
                    Category<span>*</span>
                  </label>
                </div>
              </div>
            </div>
          </div> */}
        <div className="mb-lg-3 mb-sm-0">
          <div className="row ">
            <div className="col">
              <div className="input-group file-up position-relative desig-inp">
                <span className="floatingLabel">
                  Choose Excel File <sup className="text-danger">*</sup>
                </span>
                <label
                  className="btn btn-outline-secondary position-absolute"
                  htmlFor="fileInput"
                >
                  Browse
                </label>
                <div className="inp-wrp">
                  <input
                    type="file"
                    className="form-control"
                    id="selectedFile"
                    onChange={handleFileChange}
                    accept=".xlsx, .xls"
                  />
                  <span className="filename">
                    {selectedFile ? selectedFile?.name : ''}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="two-btn justify-content-between">
          <button
            type="button"
            className="btn btn-link"
            onClick={() =>
              downloadSampleXLSX(
                [
                  'First Name',
                  'Last Name',
                  'Company',
                  'Email ID',
                  'Phone Number',
                ],
                'prospectSampleExcel.xlsx',
              )
            }
          >
            Download Sample
          </button>
          <button
            type="submit"
            className="save btn-common green-btn"
            disabled={!excelContent}
            onClick={() => {
              setLoading(true);
              const timeoutId = setTimeout(() => {
                setPreviewModal(true);
              }, 500); // 1 seconds delay

              return () => {
                setLoading(false);
                clearTimeout(timeoutId); // Clear the timeout if component re-renders or unmounts before the timeout completes
              };
            }}
          >
            Preview and Submit{' '}
            {(loading && (
              <div
                className="ms-1"
                style={{ position: 'absolute', right: '40px' }}
              >
                <div
                  className="spinner-border spinner-border-ico ico-white spinner-border-sm"
                  role="status"
                >
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            )) ||
              ' '}
          </button>
        </div>
      </div>
    </div>
  );

  const renderheader = () => (
    <div className="modal-header">
      <h5 className="modal-title" id="importLeadModalLabel">
        Import Prospect
      </h5>
    </div>
  );

  return (
    <>
      {previewModal && (
        <ExcelPreview
          content={excelContent}
          showModal={previewModal}
          closeModal={() => setPreviewModal(false)}
          setErrorCount={setErrorCount}
          errorCount={errorCount}
          setSuccessCount={setSuccessCount}
          successCount={successCount}
          selectedFile={selectedFile}
          // selectedOption={selectedOption}
          setSelectedFile={setSelectedFile}
          setPreviewModal={setPreviewModal}
          importCallback={importCallback}
        />
      )}
      <CustomModal
        bodyClassname="modal fade import-modal  employee-modal show"
        dialgName="modal-dialog modal-dialog-centered import-emp-modal"
        show={showModal}
        closeModal={closeModal}
        body={renderBody()}
        header={renderheader()}

        //   body,
        //   footer,
        //   bodyClassname,
        //   createModal,
        //   disableCenter,
      />
    </>
  );
};

export default ImportModal;
