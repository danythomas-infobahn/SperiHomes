import { useState } from 'react';
import Spreadsheet from 'react-spreadsheet';

const CommonExcelTable = ({ content = [] }) => {
  const [incrementCol, setIncrementCol] = useState(0);
  const [incrementRow, setIncrementRow] = useState(0);

  const columnLabels = Array.from(
    { length: content?.[0]?.length + incrementCol + 2 },
    (_, index) => String.fromCharCode(97 + index).toUpperCase(),
  );
  const rowLabels = Array.from(
    { length: content?.length + incrementRow },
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
        onSelect={(data) => console.log('onSelect', data)}
        onModeChange={(data) => console.log('onModeChange', data)}
        onChange={(data) => console.log('onChange', data)}
        onEvaluatedDataChange={(data) =>
          console.log('onEvaluatedDataChange', data)
        }
        // selected={}
      />
    </>
  );
};

export default CommonExcelTable;
