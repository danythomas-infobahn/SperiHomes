import { useEffect, useState } from 'react';
import '../../design/scss/employee.scss';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import usePermissionReducer from '../../store/PermissionReducer';
import AddEditModal from '../../components/CommomForm';
// import { formConfig } from './formConfig';
import { DateFormat, RenderAction } from './RenderCells';
import DeleteConfirmationModal from '../../components/DeleteConfirmationModal';

const Permission = () => {
  const [params, setParams] = useState({
    page: 1,
    total: 0,
    limit: 10,
    searchTerm: '',
  });

  const [state, setState] = useState({
    showAddModal: false,
    editData: null,
    selectedIdForDelete: null,
  });

  const {
    fetchPermission,
    desginations,
    addPermission,
    updatePermission,
    deletePermission,
    isBeingUpdated,
    totalDesignationCount,
    isLoading,
  } = usePermissionReducer((state) => state);

  // console.log('desginations', desginations);

  const { showAddModal, editData, selectedIdForDelete } = state;

  useEffect(() => {
    fetchPermission({ params });
  }, [params]);

  const cols = [
    {
      name: 'Designation',
      selector: 'name',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      sort: true,
      thclass: 'tb-head',
    },
    {
      name: 'Users',
      selector: 'noOfUsers',
      tableClasses: 'table-striped',
      sort: true,
      contentClass: 'table-content',
      thclass: 'tb-head',
    },
    {
      name: 'Short Description',
      selector: 'description',
      tableClasses: 'table-striped',
      sort: true,
      contentClass: 'table-content',
      thclass: 'tb-head',
    },
    {
      name: 'Created At',
      selector: 'createdAt',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      sort: true,
      cell: DateFormat,
      width: '400',
    },
    {
      name: 'Modified At',
      selector: 'updatedAt',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      sort: true,
      cell: DateFormat,
      width: '400',
    },
    {
      name: 'Actions',
      selector: 'linksInfo',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      onEditClick: (row) => {
        setState({ ...state, editData: row, showAddModal: true });
      },
      onDeleteClick: (row) =>
        setState({ ...state, selectedIdForDelete: row._id }),
      cell: RenderAction,
    },
  ];

  const handlePatch = ({ id, value }) => {
    updatePermission({
      id,
      formData: value,
      cb: () => {
        setState({ ...state, editData: null, showAddModal: false });
        fetchPermission({ params });
      },
    });
  };

  const handlePost = ({ value }) => {
    addPermission({
      formData: value,
      cb: () => {
        setState({ ...state, showAddModal: false });
        fetchPermission({ params });
      },
    });
  };

  const closeDeleteModal = () =>
    setState({ ...state, selectedIdForDelete: null });

  const confirmDelete = () => {
    deletePermission({
      id: selectedIdForDelete,
      cb: () => {
        closeDeleteModal();
        fetchPermission({ params });
      },
    });
  };

  return (
    <>
      <DeleteConfirmationModal
        show={selectedIdForDelete}
        onCancel={closeDeleteModal}
        onConfirm={confirmDelete}
        deleteText="Are you sure you want to delete this designation?"
        isLoading={isBeingUpdated}
      />
      <div className="page-body">
        <div className="prospect employee">
          <div className="container-fluid">
            <CommonHeader
              tableTitle="Permission Management"
              isAddEnabled
              addModalLabel="Add Permission"
              setSearch={(e) =>
                setParams({ ...params, searchTerm: e, page: 1, limit: 10 })
              }
              onAddModalClick={() => setState({ ...state, showAddModal: true })}
              exportTitle="Export"
              exportLoader={false}
            />
            <AddEditModal
              show={showAddModal}
              // formConfig={formConfig}
              handlePost={handlePost}
              handlePatch={handlePatch}
              editData={editData}
              closeModal={() =>
                setState({ ...state, showAddModal: false, editData: null })
              }
              isLoading={isBeingUpdated}
              ModalHeading={`${editData ? 'Update' : 'Create'} Employee`}
            />
          </div>

          <CustomTable
            Sl
            pagination={{ currentPage: params?.page, limit: params?.limit }}
            tableClasses="px-start"
            count={totalDesignationCount ?? 10}
            columns={cols}
            isLoading={isLoading}
            data={desginations ?? []}
            onPageChange={(currentPage) =>
              setParams({ ...params, page: currentPage })
            }
            setLimit={(newlimit) => setParams({ ...params, limit: newlimit })}
          />
        </div>
      </div>
    </>
  );
};

export default Permission;
