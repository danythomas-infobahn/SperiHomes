import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Dropdown } from "react-bootstrap";
import PropTypes from "prop-types";
import { AddIco, DeleteIcon, Pencil, ThreeDotIco } from "../svgIcons";
import AddListOption from "./AddListOption";

const EditPopup = ({
  toggleInput,
  deleteFolder,
  addListOnSubmit,
  uploadFunction,
  showAdd,
  showEdit,
  showDelete,
  showUpload,
  onCreateListLoading,
}) => {
  const [showAddList, setShowAddList] = useState(false);
  const [listName, setListName] = useState("");
  const { listCreateSuccessMessage } = useSelector(({ project }) => project);

  const handleChange = (key, value) => {
    if (key === "listName") setListName(value);
  };

  useEffect(() => {
    if (listCreateSuccessMessage) {
      setListName("");
    }
  }, [listCreateSuccessMessage]);

  return (
    <Dropdown
      onToggle={() => {
        setShowAddList(false);
        setListName("");
      }}
      bsPrefix="add-sprint"
      autoClose="outside"
    >
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        <ThreeDotIco />
      </Dropdown.Toggle>

      <Dropdown.Menu>
        {showAdd && (
          <Dropdown.Item
            onClick={() => {
              setShowAddList(!showAddList);
              setListName("");
            }}
          >
            <span className="pe-2">
              <AddIco />
            </span>
            <span>Add List</span>
          </Dropdown.Item>
        )}
        {showUpload && (
          <Dropdown.Item onClick={() => uploadFunction && uploadFunction()}>
            <span className="pe-2">
              <AddIco />
            </span>
            <span>Upload Sheet</span>
          </Dropdown.Item>
        )}
        {showEdit && (
          <Dropdown.Item
            onClick={() => {
              document.querySelector(".add-sprint").click();
              toggleInput();
            }}
          >
            <span className="pe-2">
              <Pencil />
            </span>
            Rename
          </Dropdown.Item>
        )}
        {showDelete && (
          <Dropdown.Item
            onClick={() => {
              document.querySelector(".add-sprint").click();
              deleteFolder();
            }}
          >
            <span className="pe-2 text-danger">
              <DeleteIcon />
            </span>
            <span className="text-danger">Delete</span>
          </Dropdown.Item>
        )}
        {showAddList && (
          <AddListOption
            handleChange={handleChange}
            value={listName}
            onSubmit={() => {
              addListOnSubmit(listName);
            }}
            loading={onCreateListLoading}
          />
        )}
      </Dropdown.Menu>
    </Dropdown>
  );
};

EditPopup.propTypes = {
  toggleInput: PropTypes.func,
  deleteFolder: PropTypes.func,
  addListOnSubmit: PropTypes.func,
  uploadFunction: PropTypes.func,
  showAdd: PropTypes.bool,
  showEdit: PropTypes.bool,
  showDelete: PropTypes.bool,
  showUpload: PropTypes.bool,
  onCreateListLoading: PropTypes.bool,
};

export default EditPopup;
