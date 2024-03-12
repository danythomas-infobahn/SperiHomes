import { useState } from 'react';
import Spreadsheet from 'react-spreadsheet';

const CommonExcelTable = ({ content = [] }) => {
  const [incrementCol, setIncrementCol] = useState(0);
  const [incrementRow, setIncrementRow] = useState(0);
  const [selectedRow, setSelectedRow] = useState(null);
  const [tableContent, setTableContent] = useState(content);

  const columnLabels = Array.from(
    { length: content?.[0]?.length + incrementCol + 2 },
    (_, index) => String.fromCharCode(97 + index).toUpperCase(),
  );
  const rowLabels = Array.from(
    { length: tableContent?.length + incrementRow },
    (_, index) => index + 1,
  );

  // const data = [
  //   [
  //     {
  //       value: (
  //         <div>
  //           <button disabled="">Click Me</button>
  //         </div>
  //       ),
  //     },
  //     { value: null },
  //   ],
  //   [{ value: 'Strawberry', className: 'text-danger' }, { value: 'Cookies' }],
  // ];

  const handleSelect = (data) => {
    console.log('onSelect', data);
    const selectedRowIndex = data.start;

    if (!isNaN(selectedRowIndex)) {
      setSelectedRow(selectedRowIndex);
    } else {
      console.error('Invalid selectedRowIndex:', selectedRowIndex);
    }
  };

  const handleDeleteRow = () => {
    if (!isNaN(selectedRow) && selectedRow !== null) {
      const updatedContent = [...tableContent];
      updatedContent.splice(selectedRow, 1);
      setTableContent(updatedContent);
      setSelectedRow(null);
      console.log('Deleted row:', selectedRow + 1);
    } else {
      console.error('Invalid selectedRow value:', selectedRow);
    }
  };

  return (
    <>
      {/* <button
        className="btn btn-primary"
        onClick={() => setIncrementCol(incrementCol + 1)}
      >
        Add Column
      </button>
      <button
        className="btn btn-primary"
        onClick={() => setIncrementRow(incrementRow + 1)}
      >
        Add Row
      </button> */}
      <Spreadsheet
        darkMode={false}
        className="import-table-wrp table-responsive import-edit-table"
        data={content}
        columnLabels={columnLabels}
        rowLabels={rowLabels}
        onSelect={handleSelect}
        onModeChange={(data) => console.log('onModeChange', data)}
        onChange={(data) => console.log('onChange', data)}
        onEvaluatedDataChange={(data) =>
          console.log('onEvaluatedDataChange', data)
        }
        // selected={}
      />
      {selectedRow !== null && (
        <button className="btn btn-danger" onClick={handleDeleteRow}>
          Delete Row
        </button>
      )}
    </>
  );
};

export default CommonExcelTable;
