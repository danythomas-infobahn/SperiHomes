/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import '../../design/scss/employee.scss';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import AddEditModal from '../../components/CommomForm';
import { cols } from './TableConfig';
import { formConfig } from './formConfig';
import { RenderAction } from './RenderCells';
import useWorkerReducer from '../../store/WorkerReducer';
import useWorkerTypeReducer from '../../store/WorkerTypeReducer';

const Worker = () => {
  const {
    Workers,
    createWorker,
    // deleteWorker,
    editWorker,
    getWorkers,
    isLoading,
    workerCount,
    addEditLoader,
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

  const closeModal = () => {
    setState({ ...State, showAddModal: false, editData: null });
  };

  const actionCallback = () => {
    closeModal();
    getWorkers({ params });
  };

  const handlePatch = ({ id, value }) => {
    editWorker({ id, formData: value, cb: actionCallback });
  };

  const handlePost = ({ value }) => {
    createWorker({ formData: value, cb: actionCallback });
  };

  const columnConfig = [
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
            setSearch={(e) => setParams({ ...params, searchTerm: e })}
            // showFilter
            onAddModalClick={() => setState({ ...State, showAddModal: true })}
            // showExport
            exportTitle="Export"
            exportLoader={false}
          />

          <AddEditModal
            ModalHeading="Create Worker"
            isLoading={addEditLoader}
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
            closeModal={closeModal}
          />

          <CustomTable
            Sl
            pagination={{ currentPage: params?.page, limit: params?.limit }}
            tableClasses="px-start"
            count={workerCount}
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
