/* eslint-disable react/prop-types */
import { useState } from 'react';
import * as XLSX from 'xlsx';
import CustomModal from '../../../components/CustomModal';

const ImportModal = ({ showModal, closeModal }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  console.log('selectedFile', selectedFile);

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
        const firstRow = XLSX.utils.sheet_to_json(worksheet, { header: 1 })[0];

        console.log('firstRow', firstRow);
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const renderBody = () => (
    <div className="modal-body">
      <div className="lead-form">
        <div className="mb-lg-3 mb-sm-0">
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
        </div>
        <div className="mb-lg-3 mb-sm-0">
          <div className="permInputs row ">
            <div className="col">
              <div className="input-group file-up position-relative desig-inp">
                {/* <input
                  type="file"
                  className="form-control"
                  id="selectedFile"
                  placeholder=""
                />
                <label
                  className="btn btn-outline-secondary position-absolute"
                  htmlFor="fileInput"
                >
                  Browse
                </label> */}
                <input
                  type="file"
                  className="form-control"
                  id="selectedFile"
                  onChange={handleFileChange}
                  accept=".xlsx, .xls"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="two-btn">
          <button type="submit" className="btn-common close ">
            Download Sample
          </button>
          <button
            type="submit"
            className="save btn-common green-btn"
            onClick={() => console.log('dwnld')}
          >
            Save
          </button>
        </div>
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
    <CustomModal
      bodyClassname="modal fade employee-modal show"
      dialgName="modal-dialog modal-dialog-centered  employee-modal"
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
  );
};

export default ImportModal;
