import * as XLSX from 'xlsx';
import useAlertReducer from '../store/AlertReducer';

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
  if (!link) {
    const { error } = useAlertReducer.getState();
    error('Invalid link provided for download.');
    return; // Exit function if link is invalid
  }
  const url = link;
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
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

export const formatXlsxContent = ({ excelInput, onEdit }) => {
  const header = excelInput[0].map(({ value, className }) => ({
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
  let remarkIndex;
  const remarksUpdated = formattedContent.map((row, index) => {
    const validationArr = [
      ...row,
      !index && !row.find((e) => e.value === 'Remarks')
        ? {
            key: 'Remarks',
            value: 'Remarks',
            readOnly: true,
            className: 'text-danger',
          }
        : null,
    ].filter((each) => each);
    if (validationArr.findIndex((i) => i.value === 'Remarks') !== -1)
      remarkIndex = validationArr.findIndex((i) => i.value === 'Remarks');
    console.log('remarkIndex', remarkIndex);
    const undefinedRow = row.some((i) =>
      [undefined, null, ''].includes(i.value),
    );
    row.forEach(({ value, key }) => {
      if (
        [undefined, null, ''].includes(value) &&
        undefinedRow &&
        remarkIndex
      ) {
        console.log('key', key);
        validationArr[remarkIndex] = {
          key: 'Remarks',
          value: `${key} is required`,
          readOnly: true,
          className: 'text-danger',
        };
      }
    });
    if (!undefinedRow) {
      validationArr[remarkIndex] = {
        key: 'Remarks',
        value: '',
        readOnly: true,
        className: 'text-danger',
      };
    }
    return validationArr;
  });
  debugger;

  return remarksUpdated;
};
