import { useState,useEffect } from 'react';
import Spreadsheet from 'react-spreadsheet';
import { formatXlsxContent } from '../utils/utils';

const CommonExcelTable = ({ content = [] }) => {
  const [incrementCol, setIncrementCol] = useState(0);
  const [incrementRow, setIncrementRow] = useState(0);
  const [selectedRow, setSelectedRow] = useState(null);
  const [tableContent, setTableContent] = useState(content);
  const [pageMode, setPageMode] = useState("view");
  const [selectedCell, setSelectedCell] = useState(null);
  const [isDeleted, setIsDeleted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTableContent(
      formatXlsxContent({
        excelInput: tableContent,
        onEdit: true,
        deleteHandler: deleteHandler,
      })
    );
  }, []);

  useEffect(() => {
    if(isLoaded)
      setTableContent(
        formatXlsxContent({
          excelInput: tableContent,
          onEdit: true,
          deleteHandler: deleteHandler,
        })
      );
    setIsLoaded(false);
    setIsDeleted(false);
  }, [isLoaded]);

  const columnLabels = Array.from(
    { length: content?.[0]?.length + incrementCol },
    (_, index) => String.fromCharCode(97 + index).toUpperCase(),
  );
  const rowLabels = Array.from(
    { length: tableContent?.length + incrementRow },
    (_, index) => (!index ? 'No.' : index),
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

  // const handleSelect = (data) => {
  //   console.log("onSelect", data);
  //   const selectedRowIndex = data.start;

  //   if (!isNaN(selectedRowIndex)) {
  //     setSelectedRow(selectedRowIndex);
  //   } else {
  //     console.error("Invalid selectedRowIndex:", selectedRowIndex);
  //   }
  // };

  const deleteHandler = (row) => {
    console.log(
      "data",
      tableContent.filter((v, i) => i !== row),
      row
    );
    setTableContent(tableContent.filter((v, i) => i !== row));
    setIsLoaded(true);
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
        data={tableContent}
        columnLabels={columnLabels}
        rowLabels={rowLabels}
        // onSelect={handleSelect}
        onModeChange={(mode) => setPageMode(mode)}
        onChange={(data) => {
          console.log(data);
          // setTableContent(
          //   formatXlsxContent({
          //     excelInput: data,
          //     onEdit: true,
          //     deleteHandler: deleteHandler,
          //   })
          // );
        }}
        onActivate={(cell) => setSelectedCell(cell)}
        onEvaluatedDataChange={(data) => console.log(data)}
        onBlur={() => {
          setSelectedCell(null);
          setPageMode("view");
        }}
        // selected={}
      />
    </>
  );
};

export default CommonExcelTable;
