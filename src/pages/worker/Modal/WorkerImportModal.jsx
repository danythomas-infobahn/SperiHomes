import React, { useState, useEffect } from 'react';
import CustomModal from '../../../components/CustomModal';
import ExcelPreview from '../../Prospects/Modals/ExcelPreview';
import * as XLSX from 'xlsx';
import { downloadSampleXLSX, formatXlsxContent } from '../../../utils/utils';
import Select from 'react-select';

const ImportModal = ({ showModal, closeModal, data, importCallback }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [excelContent, setExcelContent] = useState(null);
  const [previewModal, setPreviewModal] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const [successCount, setSuccessCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState({ id: null, name: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!previewModal) setLoading(false);
  }, [previewModal]);

  const [err, setErr] = useState({
    file: '',
    category: '',
  });

  const transformedData = data?.map((item) => ({
    id: item?._id,
    label: item?.name,
    value: item?._id,
  }));

  const handleSelectChange = (selectedItem) => {
    setSelectedOption(selectedItem);
    // Clear previous errors
    setErr({
      category: '',
    });
  };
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
        <div className="mb-lg-3 mb-sm-0">
          <div className="row ">
            <div className="col">
              <div className="form-floating form-floating1 desig-inp">
                <Select
                  classNamePrefix="react-select"
                  className="form-select react-select-container"
                  options={transformedData}
                  value={selectedOption}
                  onChange={handleSelectChange}
                  placeholder="Select an option"
                />
                <label htmlFor="floatingName">
                  Category<span className="text-danger">*</span>
                </label>
                {err?.category && (
                  <span className="error-txt form-error">{err?.category}</span>
                )}
              </div>
            </div>
          </div>
        </div>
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
            Preview and Submit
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
          selectedOption={selectedOption}
          setSelectedFile={setSelectedFile}
          setSelectedOption={setSelectedOption}
          importCallback={importCallback}
          setPreviewModal={setPreviewModal}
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
