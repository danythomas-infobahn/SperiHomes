import { useEffect, useState } from 'react';
import '../../design/scss/employee.scss';
import eye from '../../assets/images/eye.svg';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import useEmployeeReducer from '../../store/EmployeeReducer';

const Employee = () => {
  const [params, setParams] = useState({
    page: 1,
    total: 0,
    limit: 10,
    searchTerm: '',
  });

  const [state, setState] = useState({ showAddModal: false });

  const fetchEmployee = useEmployeeReducer((state) => state.fetchEmployee);
  const employees = useEmployeeReducer((state) => state.employees);

  useEffect(() => {
    fetchEmployee();
  }, []);

  const renderName = (row) => {
    return (
      <>
        <span className="name-letter bg-ltr">JD</span>
        {row.firstName} {row.lastName}
      </>
    );
  };

  const renderAction = () => {
    return (
      <div className="actions">
        <span className="view">
          <img src={eye} alt="eye" />
        </span>
        <span className="edit">
          <img src={edit} alt="edit" />
        </span>
        <span className="delete">
          <img src={trash} alt="delete" />
        </span>
      </div>
    );
  };
  const cols = [
    {
      name: 'Name',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      cell: renderName,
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
      cell: renderAction,
    },
  ];

  // const { showAddModal } = state;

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
