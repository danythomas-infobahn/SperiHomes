import React, { useState } from 'react';
import '../../design/scss/table-common.scss';
import '../../design/scss/dashboard.scss';
import '../../design/scss/sidebar.scss';
import '../../design/scss/prospect-modal.scss';
import '../../design/scss/form-designs.scss';
import '../../design/scss/common.scss';
import eye from '../../assets/images/eye.svg';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import AddEditModal from '../../components/EditModal.jsx';
import { isEmpty, validateEmail, validatePhone } from '../../components/Regex';
import { cols } from './TableConfig.jsx';

const Worker = () => {
  const [params, setParams] = useState({
    page: 1,
    total: 0,
    limit: 10,
    searchTerm: '',
  });
  const [State, setState] = useState({ showAddModal: false, editData: {} });

  const { showAddModal, editData } = State;

  const fieldValues = [
    { label: 'First Name', key: 'firstName' },
    { label: 'Last Name', key: 'lastName' },
    { label: 'Category', key: 'category' },
    { label: 'Email', key: 'email' },
    { label: 'Phone', key: 'phoneNumber' },
  ];

  const ValidationSchema = {
    firstName: (value, label) => {
      if (isEmpty(value, label)) return isEmpty(value, label);
      return false;
    },
    lastName: (value, label) => {
      if (isEmpty(value, label)) return isEmpty(value, label);
      return false;
    },
    category: (value, label) => {
      if (isEmpty(value, label)) return isEmpty(value, label);
      return false;
    },
    email: (value, label) => {
      if (isEmpty(value, label)) {
        return isEmpty(value, label);
      }
      if (!validateEmail(value)) {
        return `Enter a valid ${label}`;
      }
      return false;
    },
    phoneNumber: (value, label) => {
      if (isEmpty(value, label)) {
        return isEmpty(value, label);
      }
      if (!validatePhone(value)) {
        return `Enter a valid ${label}`;
      }
      return false;
    },
  };

  const handlePatch = ({ id, value }) => {
    console.log({ id, value });
  };

  const handlePost = ({ value }) => {
    console.log({ value });
  };

  const renderAction = (row) => {
    return (
      <div className="actions">
        <span className="view">
          <img src={eye} alt="eye" />
        </span>
        <span
          onClick={() =>
            setState({ ...State, editData: row, showAddModal: true })
          }
          className="edit"
        >
          <img src={edit} alt="edit" />
        </span>
        <span className="delete">
          <img src={trash} alt="delete" />
        </span>
      </div>
    );
  };

  let columnConfig = [
    ...cols,
    {
      name: 'Actions',
      selector: 'linksInfo',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      cell: renderAction,
    },
  ];
  let dummyData = [
    {
      firstName: 'John',
      lastName: 'Doe',
      category: 'Developer',
      phoneNumber: '123-456-7890',
      email: 'john.doe@example.com',
    },
    {
      firstName: 'Jane',
      lastName: 'Smith',
      category: 'Designer',
      phoneNumber: '987-654-3210',
      email: 'jane.smith@example.com',
    },
    {
      firstName: 'Michael',
      lastName: 'Johnson',
      category: 'Manager',
      phoneNumber: '555-555-5555',
      email: 'michael.johnson@example.com',
    },
  ];

  return (
    <div className="page-body">
      <div className="prospect employee">
        <div className="container-fluid">
          <CommonHeader
            tableTitle="Worker List"
            isAddEnabled
            addModalLabel="Add Worker"
            setSearchValue={(e) => setParams({ ...params, searchTerm: e })}
            showFilter
            onAddModalClick={() => setState({ ...State, showAddModal: true })}
            showExport
            exportTitle="Export"
            exportLoader={false}
          />

          <AddEditModal
            fieldValues={fieldValues}
            show={showAddModal}
            ValidationSchema={ValidationSchema}
            // isLoading={patchedLoader}
            handlePost={handlePost}
            handlePatch={handlePatch}
            editData={editData}
            closeModal={() =>
              setState({ ...State, showAddModal: false, editData: {} })
            }
          />

          <CustomTable
            Sl={true}
            pagination={{ currentPage: params?.page, limit: params?.limit }}
            tableClasses="px-start"
            count={20}
            columns={columnConfig}
            isLoading={false}
            data={dummyData}
            onPageChange={(currentPage) =>
              setParams({ ...params, page: currentPage })
            }
            setLimit={(newlimit) => setParams({ ...params, limit: newlimit })}
          />
        </div>
      </div>
    </div>
  );
};

export default Worker;
