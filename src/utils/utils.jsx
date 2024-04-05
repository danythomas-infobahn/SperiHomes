import * as XLSX from 'xlsx';
import moment from 'moment';
import useAlertReducer from '../store/AlertReducer';
import ActionCell from './ActionCell';

export const getInitials = (fullName) => {
  const nameParts = fullName?.split(' ');
  if (nameParts && nameParts.length > 0) {
    const firstName = nameParts[0];
    const lastName = nameParts[1];
    const initials = (
      firstName.charAt(0) + (lastName ? lastName.charAt(0) : '')
    ).toUpperCase();
    return initials;
  }
};

export function downloadFile({ link, fileName }) {
  // debugger;
  if (!link) {
    const { error } = useAlertReducer.getState();
    error('Invalid link provided for download.');
    return; // Exit function if link is invalid
  }

  const formattedDate = moment().format('YYYY-MM-DD_HH-mm-ss');

  // Append the formatted date to the filename
  const fileNameWithDate = `${fileName}_${formattedDate}`;
  // console.log('fileNameWithDate', fileNameWithDate, link);

  const url = link;
  const a = document.createElement('a');
  a.href = url;
  a.download = fileNameWithDate; // Set the download attribute
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url); // Release the object URL
  document.body.removeChild(a); // Remove the anchor element
}

export function downloadSampleXLSX(headings, fileName) {
  // Create a new workbook
  const workbook = XLSX.utils.book_new();

  // Create a new worksheet
  const worksheet = XLSX.utils.aoa_to_sheet([headings]);

  // Add the worksheet to the workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

  function s2ab(s) {
    const buf = new ArrayBuffer(s.length);
    const view = new Uint8Array(buf);
    for (let i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xff;
    return buf;
  }

  // Convert the workbook to a blob
  const blob = new Blob(
    [s2ab(XLSX.write(workbook, { bookType: 'xlsx', type: 'binary' }))],
    { type: 'application/octet-stream' },
  );

  // Create a download link
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName);

  // Append the link to the document body and trigger the download
  document.body.appendChild(link);
  link.click();

  // Clean up
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const formatXlsxContent = ({
  excelInput,
  onEdit,
  deleteHandler,
  setErrorCount,
  setSuccessCount,
}) => {
  const header = excelInput[0]
    ?.filter(({ key }) => !['Remarks', 'Actions'].includes(key))
    ?.map(({ value, className }) => ({
      value,
      className,
    }));
  const formattedContent = excelInput.map((i, rowIndex) =>
    header.map((each, index) => ({
      value: i[index]?.value,
      key: each.value,
      className: each.className,
      colIndex: index,
      rowIndex,
      readOnly: !rowIndex,
    })),
  );
  let errorCount = 0;
  let successCount = 0;
  let countedRows = new Set();
  const remarksUpdated = formattedContent.map((row) => {
    const validationArr = [...row];
    const emails = formattedContent.map(
      (row) => row.filter((v) => v.key === 'Email')[0],
    );
    const phone = formattedContent.map(
      (row) => row.filter((v) => v.key.toLowerCase().includes('phone'))[0],
    );

    const undefinedRow = row.some((i) =>
      [undefined, null, ''].includes(i.value),
    );
    const arr = [];
    row.forEach(({ value, key, rowIndex }) => {
      if (!rowIndex) {
        validationArr[header.length] = {
          key: 'Remarks',
          value: 'Remarks',
          readOnly: true,
          className: '',
        };
        validationArr[header.length + 1] = {
          key: 'Actions',
          value: '',
          readOnly: true,
          className: 'text-danger',
        };
        return;
      }
      validationArr[header.length + 1] = {
        key: 'Actions',
        value: undefined,
        DataViewer: (data) => {
          const { column, row } = data;
          return (
            <ActionCell
              data={data}
              deleteHandler={deleteHandler}
              key={`${column} ${row}`}
            />
          );
        },
        readOnly: true,
        className: 'text-danger',
      };
      if (!value) {
        arr.push(`${key} is Required`);
      }
      if (
        key === 'Email' &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) &&
        value.trim()
    ) {
        arr.push('Invalid Email');
    }
      if (
        key === 'Email' &&
        value &&
        emails.filter((email) => email.value?.trim() === value?.trim()).length > 1
      ) {
        arr.push('Duplicate Email');
      }
      const phoneRegex = /^((\d{3}-){2}\d{4}|\d{4,13})$/;
      if (
        key?.toLowerCase().includes('phone') &&
        value &&
        phone.filter(
          (phone) => phone?.value.toString().trim() === value.toString().trim(),
        ).length > 1
      ) {
        arr.push('Duplicate Phone No.');
      }
      if (key?.toLowerCase().includes('phone') && value) {
        // Check if the value matches the pattern for a valid phone number
        if (!phoneRegex.test(value?.toString().trim())) {
          arr.push('Invalid  Phone No.');
        }
        if (!undefinedRow) {
          validationArr[header.length] = {
            key: 'Remarks',
            value: '',
            readOnly: true,
            className: 'text-danger',
          };
        }
      }
      validationArr[header.length] = {
        key: 'Remarks',
        value: arr.join('\n'),
        readOnly: true,
        className: 'text-danger',
      };
    });
    if (!undefinedRow) successCount = formattedContent.length - 1 - errorCount;
    // row which have remarks
    if (arr.length > 0 && !countedRows.has(row)) {
      errorCount += 1;
      countedRows.add(row);
    }
    return validationArr;
  });
  setSuccessCount(successCount);
  setErrorCount(errorCount);

  return remarksUpdated;
};
