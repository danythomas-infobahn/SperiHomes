/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import AddEditModal from '../../components/CommomForm';
import { cols } from './TableConfig';
import { formConfig } from './formConfig';
import { RenderAction } from './RenderCells';
import useWorkerTypeReducer from '../../store/WorkerTypeReducer';
import DeleteConfirmationModal from '../../components/DeleteConfirmationModal';

const WorkerTypes = () => {
  const {
    WorkerTypes,
    createWorkerType,
    editWorkerType,
    getWorkerType,
    isLoading,
    workerTypeCount,
    addEditLoader,
    deleteWorkerType,
  } = useWorkerTypeReducer((state) => state);

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    searchTerm: '',
    sortBy: 'createdAt',
    sortOrder: -1,
  });
  const [State, setState] = useState({
    showAddModal: false,
    editData: null,
    selectedForDelete: false,
  });

  const { showAddModal, editData, selectedForDelete } = State;

  useEffect(() => {
    getWorkerType({ params });
  }, [params]);

  const closeModal = () => {
    setState({
      ...State,
      showAddModal: false,
      editData: null,
      selectedForDelete: null,
    });
  };

  const actionCallback = () => {
    closeModal();
    getWorkerType({ params });
  };

  const handlePatch = ({ id, value }) => {
    editWorkerType({ id, formData: value, cb: actionCallback });
  };

  const handlePost = ({ value }) => {
    createWorkerType({
      formData: { ...value, isVisible: true },
      cb: actionCallback,
    });
  };

  const closeDeleteModal = () =>
    setState({ ...State, selectedForDelete: null });

  const confirmDelete = () => {
    deleteWorkerType({ id: selectedForDelete?._id, cb: actionCallback });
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
        deleteText={`Are you sure you want to delete the worker type ${selectedForDelete?.name}?`}
      />
      <div className="page-body">
        <div className="prospect employee">
          <div className="container-fluid">
            <CommonHeader
              tableTitle="Worker Type List"
              isAddEnabled
              addModalLabel="Add Worker Type"
              setSearch={(e) => setParams({ ...params, searchTerm: e })}
              onAddModalClick={() => setState({ ...State, showAddModal: true })}
              exportTitle="Export"
              exportLoader={false}
            />

            <AddEditModal
              isLoading={addEditLoader}
              ModalHeading={
                editData ? 'Update Worker Type' : 'Create Worker Type'
              }
              show={showAddModal}
              formConfig={formConfig}
              handlePost={handlePost}
              handlePatch={handlePatch}
              editData={editData}
              groupInputBy={1}
              closeModal={closeModal}
              workerClassName
              className="workerTypeModal"
            />
          </div>

          <CustomTable
            Sl
            pagination={{ currentPage: params?.page, limit: params?.limit }}
            tableClasses="px-start"
            count={workerTypeCount}
            columns={columnConfig}
            isLoading={isLoading}
            data={WorkerTypes}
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

export default WorkerTypes;
