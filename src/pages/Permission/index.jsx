import { useEffect, useState } from 'react';
import '../../design/scss/employee.scss';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import usePermissionReducer from '../../store/PermissionReducer';
import { DateFormat, RenderAction, renderUpdatedBy } from './RenderCells';
import { PermissionModal } from './Modals/AddEditPermission';
import DeleteConfirmationModal from '../../components/DeleteConfirmationModal';

const Permission = () => {
  const [permissionArray, setPermissionArray] = useState([]);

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

  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  const {
    fetchPermission,
    designations,
    getPermission,
    permissionsList,
    addPermission,
    updatePermission,
    deletePermission,
    isBeingUpdated,
    totalDesignationCount,
    isLoading,
    addEditLoading,
    successMessage,
  } = usePermissionReducer((state) => state);

  useEffect(() => {
    fetchPermission({ params });
    getPermission();
  }, [params]);

  useEffect(() => {
    if (successMessage);
    setShowPermissionModal(false);
    setShowDeleteModal(false);
    fetchPermission({ params });
    getPermission();
  }, [successMessage]);

  const cols = [
    {
      name: 'Designation',
      selector: 'name',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      sort: true,
      thclass: 'tb-head',
      width: '400',
    },
    {
      name: 'Users',
      selector: 'noOfUsers',
      tableClasses: 'table-striped',
      sort: true,
      contentClass: 'table-content',
      thclass: 'tb-head',
      width: '400',
    },
    {
      name: 'Short Description',
      selector: 'description',
      tableClasses: 'table-striped',
      sort: true,
      contentClass: 'table-content',
      thclass: 'tb-head',
      width: '400',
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
      name: 'Modified By',
      selector: 'updatedBy',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      sort: true,
      cell: renderUpdatedBy,
      width: '400',
    },
    {
      name: 'Actions',
      selector: 'linksInfo',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      onEditClick: (row) => {
        setShowPermissionModal(row);
        setState({ ...state, editData: row, showAddModal: true });
      },
      onDeleteClick: (row) => {
        setShowDeleteModal(row?._id);
        setState({ ...state, selectedIdForDelete: row._id });
      },
      cell: RenderAction,
    },
  ];

  return (
    <div className="page-body">
      <div className="prospect employee">
        <div className="container-fluid">
          <CommonHeader
            tableTitle="Designation Management"
            isAddEnabled
            addModalLabel="Add Designation"
            setSearch={(e) =>
              setParams({ ...params, searchTerm: e, page: 1, limit: 10 })
            }
            onAddModalClick={() => {
              setState({ ...state, showAddModal: true });
              setShowPermissionModal(true);
            }}
            exportTitle="Export"
            exportLoader={false}
          />
        </div>
        <CustomTable
          Sl
          pagination={{ currentPage: params?.page, limit: params?.limit }}
          tableClasses="px-start"
          count={totalDesignationCount ?? 10}
          columns={cols}
          isLoading={isLoading}
          data={designations ?? []}
          onPageChange={(currentPage) =>
            setParams({ ...params, page: currentPage })
          }
          setLimit={(newlimit) =>
            setParams({ ...params, limit: newlimit, page: 1 })
          }
        />

        {!!showPermissionModal && (
          <PermissionModal
            showModal={showPermissionModal}
            closeModal={() => setShowPermissionModal(false)}
            permissionArray={permissionArray}
            setPermissionArray={setPermissionArray}
            permissionsList={permissionsList?.modulePermissions}
            addPermission={addPermission}
            addEditLoading={addEditLoading}
            updatePermission={updatePermission}
          />
        )}
        <DeleteConfirmationModal
          show={showDeleteModal}
          onCancel={() => setShowDeleteModal(null)}
          onConfirm={() =>
            deletePermission({
              id: showDeleteModal,
            })
          }
          // deleteText={`Are you sure you want to delete the employee ${selectedIdForDelete?.firstName} ${selectedIdForDelete?.lastName}?`}
          deleteText="Are you sure you want to delete this designation?"
          isLoading={isBeingUpdated}
        />
      </div>
    </div>
  );
};

export default Permission;
