/* eslint-disable no-useless-return */
/* eslint-disable react/prop-types */
import { useState } from 'react';
import * as XLSX from 'xlsx';
import Select from 'react-select';
import CustomModal from '../../../components/CustomModal';
import useWorkerReducer from '../../../store/WorkerReducer';
import ExcelPreview from '../../Prospects/Modals/ExcelPreview';

const ImportModal = ({ showModal, closeModal, data, importCallback }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewModal, setPreviewModal] = useState(false);
  const [excelContent, setExcelContent] = useState(null);

  const { uploadWorkers, isLoadingUpload } = useWorkerReducer((state) => state);

  const [err, setErr] = useState({
    file: '',
    category: '',
  });

  const transformedData = data?.map((item) => ({
    id: item?._id,
    label: item?.name,
    value: item?._id,
  }));

  const [selectedOption, setSelectedOption] = useState({ id: null, name: '' });

  const handleSelectChange = (selectedItem) => {
    setSelectedOption(selectedItem);
    // Clear previous errors
    setErr({
      category: '',
    });
  };

  // download sample
  const downloadSample = (e) => {
    e.preventDefault();
    const data = [
      ['First Name', 'Last Name', 'Email', 'Phone Number'],
      ['Sample', 's', 'sample@example.com', '1234567890'],
    ];

    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'SampleSheet');

    XLSX.writeFile(wb, 'workersSample.xlsx');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);

    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e?.target?.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const excelContent = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        const headers = XLSX.utils.sheet_to_json(worksheet, { header: 1 })[0];

        console.log('firstRow', headers);
        setExcelContent(
          excelContent.map((i) =>
            i.map((each) => ({
              value: each,
            })),
          ),
        );
      };
      reader.readAsArrayBuffer(file);
    }
    setErr({
      file: '',
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const formData = new FormData();

    if (!selectedOption?.value) {
      setErr((prevErr) => ({
        ...prevErr,
        category: 'Category is required',
      }));
    } else {
      setErr((prevErr) => ({
        ...prevErr,
        category: '',
      }));
    }

    if (!selectedFile) {
      setErr((prevErr) => ({
        ...prevErr,
        file: 'File is required',
      }));
    } else {
      setErr((prevErr) => ({
        ...prevErr,
        file: '',
      }));
    }

    if (selectedOption?.value && selectedFile) {
      formData.append('id', selectedOption?.value);
      formData.append('file', selectedFile);

      uploadWorkers({
        val: formData,
        setFile: () => setSelectedFile(null),
        options: () => setSelectedOption({ id: null, name: '' }),
        getCall: () => importCallback(),
        previewModal: () => setPreviewModal(true),
      });
    }
  };

  const renderBody = () => (
    <div className="modal-body">
      <div className="lead-form">
        <form>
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
                    <span className="error-txt form-error">
                      {err?.category}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="mb-3">
            <div className="row ">
              <div className="col">
                <div className="input-group file-up position-relative desig-inp">
                  <span className="floatingLabel">
                    Choose Excel File <span className="text-danger">*</span>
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
                    {err?.file && (
                      <span className="error-txt form-error">{err?.file}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="two-btn justify-content-between">
            <button
              type="submit"
              className="btn-common close "
              onClick={downloadSample}
            >
              Download Sample
            </button>
            <button
              type="submit"
              className="save btn-common green-btn"
              // disabled={!excelContent}
              onClick={handleSave}
            >
              {isLoadingUpload ? (
                <div className="spinner-border spinner-border-sm" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              ) : (
                'Submit'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderheader = () => (
    <div className="modal-header">
      <h5 className="modal-title" id="importLeadModalLabel">
        Import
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
        />
      )}
      <CustomModal
        bodyClassname="modal fade import-modal  employee-modal show"
        dialgName="modal-dialog modal-dialog-centered import-emp-modal"
        show={showModal}
        closeModal={() => {
          closeModal();
          setErr({
            category: '',
            file: '',
          });
          setSelectedFile(null);
          setSelectedOption({ id: null, name: '' });
        }}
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
