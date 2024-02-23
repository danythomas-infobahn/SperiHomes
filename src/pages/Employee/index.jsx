import { useEffect, useState } from 'react';
import '../../design/scss/employee.scss';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import useEmployeeReducer from '../../store/EmployeeReducer';
import AddEditModal from '../../components/CommomForm';
import { formConfig } from './formConfig';
import { RenderAction, RenderName } from './RenderCells';
import DeleteConfirmationModal from '../../components/DeleteConfirmationModal';

const Employee = () => {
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

  const fetchEmployee = useEmployeeReducer((state) => state.fetchEmployee);
  const employees = useEmployeeReducer((state) => state.employees);
  const addEmployee = useEmployeeReducer((state) => state.addEmployee);
  const updateEmployee = useEmployeeReducer((state) => state.updateEmployee);
  const deleteEmployee = useEmployeeReducer((state) => state.deleteEmployee);
  const isBeingUpdated = useEmployeeReducer((state) => state.isBeingUpdated);

  const { showAddModal, editData, selectedIdForDelete } = state;

  useEffect(() => {
    fetchEmployee();
  }, []);

  const cols = [
    {
      name: 'Name',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      cell: RenderName,
    },
    {
      name: 'Phone No.',
      selector: 'phoneNumber',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
    },
    {
      name: 'Email',
      selector: 'email',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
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
    updateEmployee({
      id,
      formData: value,
      cb: () => {
        setState({ ...state, editData: null, showAddModal: false });
        fetchEmployee();
      },
    });
  };

  const handlePost = ({ value }) => {
    addEmployee({
      formData: value,
      cb: () => {
        setState({ ...state, showAddModal: false });
        fetchEmployee();
      },
    });
  };

  const closeDeleteModal = () =>
    setState({ ...state, selectedIdForDelete: null });

  const confirmDelete = () => {
    deleteEmployee({
      id: selectedIdForDelete,
      cb: () => {
        closeDeleteModal();
        fetchEmployee();
      },
    });
  };

  return (
    <>
      <DeleteConfirmationModal
        show={selectedIdForDelete}
        onCancel={closeDeleteModal}
        onConfirm={confirmDelete}
        deleteText="Are you sure you want to delete this employee?"
        isLoading={isBeingUpdated}
      />
      <div className="page-body">
        <div className="prospect employee">
          <div className="container-fluid">
            <CommonHeader
              tableTitle="Employee List"
              isAddEnabled
              addModalLabel="Add Employee"
              setSearchValue={(e) => setParams({ ...params, searchTerm: e })}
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

            <CustomTable
              Sl
              pagination={{ currentPage: params?.page, limit: params?.limit }}
              tableClasses="px-start"
              count={20}
              columns={cols}
              isLoading={false}
              data={employees ?? []}
              onPageChange={(currentPage) =>
                setParams({ ...params, page: currentPage })
              }
              setLimit={(newlimit) => setParams({ ...params, limit: newlimit })}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Employee;
