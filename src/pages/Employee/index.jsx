import { useEffect, useState } from 'react';
import '../../design/scss/employee.scss';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import useEmployeeReducer from '../../store/EmployeeReducer';
import AddEditModal from '../../components/CommomForm';
import { formConfig } from './formConfig';
import {
  DateFormat,
  RenderAction,
  RenderName,
  // changeDesgination,
} from './RenderCells';
import DeleteConfirmationModal from '../../components/DeleteConfirmationModal';
import usePermissionReducer from '../../store/PermissionReducer';
import CustomSelect from '../../components/CustomSelect';
import { changeStatus } from '../Prospects/RenderCells';

const Employee = () => {
  const [params, setParams] = useState({
    page: 1,
    total: 0,
    limit: 10,
    searchTerm: '',
    sortOrder: -1,
    sortBy: 'createdAt',
  });

  const [state, setState] = useState({
    showAddModal: false,
    editData: null,
    selectedIdForDelete: null,
  });

  const {
    fetchEmployee,
    employees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    isBeingUpdated,
    totalEmployeeCount,
    isLoading,
    successMessage,
  } = useEmployeeReducer((state) => state);
  const { fetchPermission, designations } = usePermissionReducer(
    (state) => state,
  );

  const { showAddModal, editData, selectedIdForDelete } = state;

  useEffect(() => {
    if (successMessage) fetchEmployee({ params });
  }, [successMessage]);

  useEffect(() => {
    fetchPermission({});
  }, []);

  useEffect(() => {
    fetchEmployee({ params });
  }, [params]);

  const designationsOptions = () =>
    designations
      ?.map(({ _id, name }) => ({
        label: name,
        value: _id,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));

  const statusChangeOptions = [
    { value: 'inactive', label: 'Blocked' },
    { value: 'active', label: 'Active' },
  ];

  const cols = [
    {
      name: 'Name',
      selector: 'firstName',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      sort: true,
      thclass: 'tb-head',
      cell: RenderName,
      width: '400',
    },
    {
      name: 'Designation',
      selector: 'designation',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      sort: true,
      thclass: 'tb-head',
      cell: ({ row }) => (
        <CustomSelect
          value={row?.designation ? row?.designation?._id : 'select'}
          onChange={({ value }) => {
            const formData = new FormData();
            formData.append('designation', value);
            updateEmployee({ id: row?._id, formData });
          }}
          className="desig-sel-wrp"
          classNamePrefix="desig-sel"
          options={designationsOptions()}
        />
      ),
      width: '400',
    },
    {
      name: 'Phone No.',
      selector: 'phoneNumber',
      tableClasses: 'table-striped',
      sort: true,
      contentClass: 'table-content',
      thclass: 'tb-head',
      width: '200',
    },
    {
      name: 'Email',
      selector: 'email',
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
      name: 'Status',
      selector: 'status',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      sort: true,
      cell: ({ row }) =>
        changeStatus({
          row,
          Options: statusChangeOptions,
          handleClick: (change) => {
            updateEmployee({ id: row._id, formData: { status: change } });
          },
        }),
      width: '200',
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
      onDeleteClick: (row) => setState({ ...state, selectedIdForDelete: row }),
      cell: RenderAction,
      width: '200',
    },
  ];

  const handlePatch = ({ id, value }) => {
    updateEmployee({
      id,
      formData: value,
      cb: () => {
        setState({ ...state, editData: null, showAddModal: false });
        fetchEmployee({ params });
      },
    });
  };

  const handlePost = ({ value }) => {
    addEmployee({
      formData: value,
      cb: () => {
        setState({ ...state, showAddModal: false });
        fetchEmployee({ params });
      },
    });
  };

  const closeDeleteModal = () =>
    setState({ ...state, selectedIdForDelete: null });

  const confirmDelete = () => {
    deleteEmployee({
      id: selectedIdForDelete._id,
      cb: () => {
        closeDeleteModal();
        fetchEmployee({ params });
      },
    });
  };

  const employeeFilterOptions = [
    {
      fieldName: 'Name',
      BE_keyName: 'firstName',
      fieldType: 'search',
      placeholder: 'name',
    },
    {
      fieldName: 'Designation',
      BE_keyName: 'designation',
      placeholder: 'designation',
      Options: designationsOptions(),
    },
    { fieldName: 'Created At', fieldType: 'date', BE_keyName: 'createdAt' },
  ];

  return (
    <>
      <DeleteConfirmationModal
        show={selectedIdForDelete}
        onCancel={closeDeleteModal}
        onConfirm={confirmDelete}
        deleteText={`Are you sure you want to delete the employee ${selectedIdForDelete?.firstName} ${selectedIdForDelete?.lastName}?`}
        isLoading={isBeingUpdated}
      />
      <div className="page-body">
        <div className="prospect employee">
          <div className="container-fluid">
            <CommonHeader
              tableTitle="Employee List"
              isAddEnabled
              addModalLabel="Add Employee"
              filterOptions={employeeFilterOptions}
              showFilter
              applyFilter={(conditions) =>
                setParams({ ...params, page: 1, limit: 10, filter: conditions })
              }
              setSearch={(e) =>
                setParams({ ...params, searchTerm: e, page: 1, limit: 10 })
              }
              onAddModalClick={() => setState({ ...state, showAddModal: true })}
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
            count={totalEmployeeCount ?? 10}
            columns={cols}
            isLoading={isLoading}
            data={employees ?? []}
            onPageChange={(currentPage) =>
              setParams({ ...params, page: currentPage })
            }
            setLimit={(newlimit) =>
              setParams({ ...params, limit: newlimit, page: 1 })
            }
            onSorting={(sortBy) => {
              setParams({
                ...params,
                sortBy,
                sortOrder: params?.sortOrder === -1 ? 1 : -1,
                page: 1,
              });
            }}
          />
        </div>
      </div>
    </>
  );
};

export default Employee;
