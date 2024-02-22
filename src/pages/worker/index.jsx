import React, { useEffect, useState } from 'react';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import AddEditModal from '../../components/EditModal';
import { cols } from './TableConfig';
import { formConfig } from './formConfig.js';
import { RenderAction } from './RenderCells.jsx';
import useWorkerReducer from '../../store/WorkerReducer.js';
import '../../design/scss/employee.scss';

const Worker = () => {
  const {
    Workers,
    // createWorker,
    // deleteWorker,
    // editWorker,
    getWorkers,
    isLoading,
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
            show={showAddModal}
            formConfig={formConfig}
            handlePost={handlePost}
            handlePatch={handlePatch}
            editData={editData}
            closeModal={() =>
              setState({ ...State, showAddModal: false, editData: {} })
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
