import { useEffect, useState } from 'react';
import '../../design/scss/employee.scss';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import useEmployeeReducer from '../../store/EmployeeReducer';
import AddEditModal from '../../components/CommomForm';
import { formConfig } from './formConfig';
import { RenderAction, RenderName } from './RenderCells';

const Employee = () => {
  const [params, setParams] = useState({
    page: 1,
    total: 0,
    limit: 10,
    searchTerm: '',
  });

  const [state, setState] = useState({ showAddModal: false, editData: null });

  const fetchEmployee = useEmployeeReducer((state) => state.fetchEmployee);
  const employees = useEmployeeReducer((state) => state.employees);
  const addEmployee = useEmployeeReducer((state) => state.addEmployee);
  const updateEmployee = useEmployeeReducer((state) => state.updateEmployee);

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
      cell: RenderAction,
    },
  ];

  const handlePatch = ({ id, value }) => {
    updateEmployee({ id, formData: value });
  };

  const handlePost = ({ value }) => {
    addEmployee({ formData: value });
  };

  const { showAddModal, editData } = state;

  return (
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
  );
};

export default Employee;
