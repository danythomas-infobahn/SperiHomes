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
import DeleteConfirmationModal from '../../components/DeleteConfirmationModal';
import ImportModal from './Modal/WorkerImportModal';

const Worker = () => {
  const {
    Workers,
    createWorker,
    deleteWorker,
    editWorker,
    getWorkers,
    isLoading,
    workerCount,
    addEditLoader,
    getWorkersXlx,
    isLoadingExcel,
  } = useWorkerReducer((state) => state);
  const { getWorkerType, WorkerTypes } = useWorkerTypeReducer((state) => state);

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    searchTerm: '',
    sortBy: 'createdAt',
    sortOrder: -1,
    filter: null,
  });

  const [State, setState] = useState({
    showAddModal: false,
    editData: null,
    selectedForDelete: null,
  });

  const [showImportModal, setShowImportModal] = useState(null);

  const { showAddModal, editData, selectedForDelete } = State;

  console.log('Workers', Workers);
  useEffect(() => {
    getWorkers({ params });
    getWorkerType({});
  }, [params]);

  const closeModal = () => {
    setState({
      ...State,
      showAddModal: false,
      editData: null,
      selectedForDelete: null,
    });
  };

  const importCallback = () => {
    setShowImportModal(null);
    getWorkers({ params });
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

  const closeDeleteModal = () =>
    setState({ ...State, selectedForDelete: null });

  const confirmDelete = () => {
    deleteWorker({ id: selectedForDelete?._id, cb: actionCallback });
  };

  const uniqueCategoryOptions = Workers
    ? Workers?.filter(
        (worker, index, self) =>
          index ===
          self?.findIndex((w) => w?.workerTypeName === worker?.workerTypeName),
      )?.map((e) => ({
        value: e?.workerTypeId,
        label: e?.workerTypeName,
      }))
    : [];

  const workersFilterOptions = [
    {
      fieldName: 'Name',
      BE_keyName: 'firstName',
      fieldType: 'search',
      placeholder: 'name',
      // Options:
      //   Workers?.map((e) => ({
      //     value: e?._id,
      //     label: `${e?.firstName} ${e?.lastName}`,
      //   })) || [],
    },
    {
      fieldName: 'Category',
      BE_keyName: 'workerTypeName',
      placeholder: 'category',
      Options: uniqueCategoryOptions,
    },
    { fieldName: 'Created At', fieldType: 'date', BE_keyName: 'createdAt' },
  ];

  console.log(workersFilterOptions);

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
      onDeleteClick: (row) => setState({ ...State, selectedForDelete: row }),
      cell: RenderAction,
      width: '200',
    },
  ];

  return (
    <>
      <DeleteConfirmationModal
        show={selectedForDelete}
        onCancel={closeDeleteModal}
        onConfirm={confirmDelete}
        isLoading={addEditLoader}
        deleteText={`Are you sure you want to delete this worker ${selectedForDelete?.firstName} ${selectedForDelete?.lastName}?`}
      />
      <ImportModal
        showModal={showImportModal}
        closeModal={() => setShowImportModal(null)}
        data={WorkerTypes}
        params={params}
        importCallback={importCallback}
      />

      <div className="page-body">
        <div className="prospect employee">
          <div className="container-fluid">
            <CommonHeader
              tableTitle="Worker List"
              setSearch={(e) =>
                setParams({ ...params, searchTerm: e, page: 1, limit: 10 })
              }
              filterOptions={workersFilterOptions}
              showFilter
              applyFilter={(conditions) =>
                setParams({ ...params, filter: conditions })
              }
              isAddEnabled
              addModalLabel="Add Worker"
              // setSearch={(e) => setParams({ ...params, searchTerm: e })}
              onAddModalClick={() => setState({ ...State, showAddModal: true })}
              exportTitle="Export"
              exportLoader={isLoadingExcel}
              showExport
              showImport
              onImportClick={() => setShowImportModal(true)}
              onExportClick={(e) => {
                let allParams = {
                  ...params,
                  page: null,
                  limit: null,
                };
                if (e === 'excel') {
                  allParams = { ...allParams, excelExport: e === 'excel' };
                }
                if (e === 'pdf') {
                  allParams = { ...allParams, pdfExport: e === 'pdf' };
                }
                getWorkersXlx({
                  params: allParams,
                });
              }}
              exportOption={[
                { label: 'PDF', value: 'pdf' },
                { label: 'Excel', value: 'excel' },
              ]}
            />

            <AddEditModal
              ModalHeading={editData ? 'Update Worker' : 'Create Worker'}
              isLoading={addEditLoader}
              show={showAddModal}
              formConfig={formConfig?.map((e) => {
                if (e.label === 'Category')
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
          </div>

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
            setLimit={(newlimit) =>
              setParams({ ...params, limit: newlimit, page: 1 })
            }
            onSorting={(sortBy) =>
              setParams({
                ...params,
                sortBy,
                sortOrder: params?.sortOrder === -1 ? 1 : -1,
                page: 1,
              })
            }
          />
        </div>
      </div>
    </>
  );
};

export default Worker;
