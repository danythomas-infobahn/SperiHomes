import React, { useEffect, useState } from 'react';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import AddEditModal from '../../components/EditModal.jsx';
import { cols } from './TableConfig.jsx';
import { ValidationSchema } from './ValidationSchema.js';
import { RenderAction } from './RenderCells.jsx';
import useWorkerReducer from '../../store/WorkerReducer.js';

const Worker = () => {
  const {
    Workers,
    // createWorker,
    // deleteWorker,
    // editWorker,
    getWorkers,
    // isLoading,
    // workerCount,
  } = useWorkerReducer((state) => state);

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    searchTerm: '',
  });
  const [State, setState] = useState({ showAddModal: false, editData: {} });

  const { showAddModal, editData } = State;

  useEffect(() => {
    getWorkers({ params });
  }, [params]);

  const fieldValues = [
    { label: 'First Name', key: 'firstName' },
    { label: 'Last Name', key: 'lastName' },
    {
      label: 'Catagory',
      key: 'catagory',
      options: [
        { value: '', key: 'Select Catagory' },
        { value: 'Dummy1', key: 'Dummy1' },
        { value: 'Dummy2', key: 'Dummy2' },
        { value: 'Dummy3', key: 'Dummy3' },
      ],
    },
    { label: 'Email', key: 'email' },
    { label: 'Phone', key: 'phoneNumber' },
  ];

  const handlePatch = ({ id, value }) => {
    console.log({ id, value });
  };

  const handlePost = ({ value }) => {
    console.log({ value });
  };

  let columnConfig = [
    ...cols,
    {
      name: 'Actions',
      selector: 'linksInfo',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      onEditClick: (row) => {
        setState({ ...State, editData: row, showAddModal: true });
      },
      cell: RenderAction,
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
            data={Workers}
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
