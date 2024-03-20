import { useEffect, useState } from "react";

import DelIco from "../assets/images/delete.svg";
import { Spinner } from "react-bootstrap";

const ActionCell = ({ data, deleteHandler }) => {
  const [loading, setLoading] = useState(false);
  
  const handleRowDelete = () => {
    setLoading(true);
    const timeoutId = setTimeout(() => {
      deleteHandler(data.row);
    }, 1000); // 1 seconds delay
    
    return () => {
      setLoading(false);
      clearTimeout(timeoutId); // Clear the timeout if component re-renders or unmounts before the timeout completes
    };
  };

  return (
    <div
      style={{
        position: "relative",
        zIndex: 999,
        display: "flex",
        justifyContent: "center",
      }}
    >
      {loading ? (
        <Spinner
          size="sm"
          as="span"
          animation="border"
          aria-hidden="true"
          className="custom-spinner"
        /> // You can customize the loader styles as per your design
      ) : (
        <button
          type="button"
          className="excel-row-delete"
          onClick={handleRowDelete}
        >
          <img src={DelIco} alt="del" />
        </button>
      )}
    </div>
  );
};
export default ActionCell;
