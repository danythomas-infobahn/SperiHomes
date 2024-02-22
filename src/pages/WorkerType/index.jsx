import React, { useEffect, useState } from 'react';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import AddEditModal from '../../components/EditModal';
import { cols } from './TableConfig';
import { formConfig } from './formConfig.js';
import { RenderAction } from './RenderCells.jsx';
import useWorkerTypeReducer from '../../store/WorkerTypeReducer.js';

const WorkerTypeTypes = () => {
  const {
    WorkerTypes,
    createWorkerType,
    // deleteWorkerType,
    editWorkerType,
    getWorkerType,
    isLoading,
    // WorkerTypeCount,
  } = useWorkerTypeReducer((state) => state);

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    searchTerm: '',
  });
  const [State, setState] = useState({ showAddModal: false, editData: null });

  const { showAddModal, editData } = State;

  useEffect(() => {
    getWorkerType({ params });
  }, [params]);

  const handlePatch = ({ id, value }) => {
    editWorkerType({ id, formData: value });
  };

  const handlePost = ({ value }) => {
    createWorkerType({ formData: { ...value, isVisible: true } });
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
            tableTitle="WorkerType List"
            isAddEnabled
            addModalLabel="Add WorkerType"
            setSearchValue={(e) => setParams({ ...params, searchTerm: e })}
            showFilter
            onAddModalClick={() => setState({ ...State, showAddModal: true })}
            showExport
            exportTitle="Export"
            exportLoader={false}
          />

          <AddEditModal
            ModalHeading="Create WorkerType"
            show={showAddModal}
            formConfig={formConfig}
            handlePost={handlePost}
            handlePatch={handlePatch}
            editData={editData}
            closeModal={() =>
              setState({ ...State, showAddModal: false, editData: null })
            }
          />

          <CustomTable
            Sl
            pagination={{ currentPage: params?.page, limit: params?.limit }}
            tableClasses="px-start"
            count={20}
            columns={columnConfig}
            isLoading={isLoading}
            data={WorkerTypes}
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

export default WorkerTypeTypes;
