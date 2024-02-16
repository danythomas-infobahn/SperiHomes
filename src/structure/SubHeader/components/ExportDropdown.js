import Select from "react-select";
import xlsImage from "../../../assets/images/xls_dropdown.svg";
import pdfImage from "../../../assets/images/pdf_dropdown.svg";
/* eslint-disable */

const ExportDropdown = ({ exportFnc, onExportOptionChange }) => {
  const exportOptions = [
    {
      label: (
        <div>
          <img
            src={xlsImage}
            alt="Excel"
            style={{ marginRight: "8px", width: "24px", height: "24px" }}
          />
          Export as Excel
        </div>
      ),
      value: "excel",
    },
    {
      label: (
        <div>
          <img
            src={pdfImage}
            alt="PDF"
            style={{ marginRight: "8px", width: "24px", height: "24px" }}
          />
          Export as PDF
        </div>
      ),
      value: "pdf",
    },
  ];
  return (
    <Select
      options={exportOptions}
      isSearchable={false}
      onChange={(selectedOption) => {
        onExportOptionChange(selectedOption);
        if (selectedOption && selectedOption.value === "excel") {
          exportFnc();
        } else if (selectedOption && selectedOption.value === "pdf") {
          // Handle PDF export logic
          // Add your PDF export logic here
        }
      }}
    />
  );
};

export default ExportDropdown;
