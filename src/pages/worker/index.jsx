import React, { useEffect, useState } from 'react';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import AddEditModal from '../../components/EditModal';
import { cols } from './TableConfig';
import { formConfig } from './formConfig.js';
import { RenderAction } from './RenderCells.jsx';
import useWorkerReducer from '../../store/WorkerReducer.js';
import '../../design/scss/employee.scss';
import useWorkerTypeReducer from '../../store/WorkerTypeReducer.js';

const Worker = () => {
  const {
    Workers,
    createWorker,
    // deleteWorker,
    editWorker,
    getWorkers,
    isLoading,
    // workerCount,
  } = useWorkerReducer((state) => state);
  const { getWorkerType, WorkerTypes } = useWorkerTypeReducer((state) => state);

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    searchTerm: '',
  });
  const [State, setState] = useState({ showAddModal: false, editData: null });

  const { showAddModal, editData } = State;

  useEffect(() => {
    getWorkers({ params });
    getWorkerType({});
  }, [params]);

  const handlePatch = ({ id, value }) => {
    editWorker({ id, formData: value });
  };

  const handlePost = ({ value }) => {
    createWorker({ formData: value });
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
            ModalHeading="Create Worker"
            show={showAddModal}
            formConfig={formConfig?.map((e) => {
              if (e.label === 'Type')
                e.options = WorkerTypes?.map((f) => ({
                  label: f.name,
                  value: f._id,
                }));
              return e;
            })}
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
