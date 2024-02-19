import React, { useEffect, useState } from 'react';
import '../../design/scss/table-common.scss';
import '../../design/scss/dashboard.scss';
import '../../design/scss/sidebar.scss';
import '../../design/scss/prospect-modal.scss';
import '../../design/scss/form-designs.scss';
import '../../design/scss/common.scss';
import eye from '../../assets/images/eye.svg';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import AddEditModal from './EditModal';
import CustomModal from '../../components/CustomModal';
import useProspectReducer from '../../store/ProspectReducer';

const Prospects = () => {
  const [params, setParams] = useState({
    page: 1,
    total: 0,
    limit: 10,
    searchTerm: '',
  });
  const [State, setState] = useState({ showAddModal: false });
  const getProspects = useProspectReducer((state) => state.getProspects);
  const prospects = useProspectReducer((state) => state.prospects);

  useEffect(() => {
    getProspects();
  }, []);

  console.log('prospects', prospects);

  const { showAddModal } = State;

  const renderName = (row) => {
    return (
      <>
        <span className="name-letter bg-ltr">JD</span>
        {row.name}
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
  let cols = [
    {
      name: 'Lead Name',
      selector: 'name',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
      cell: renderName,
    },
    {
      name: 'Company',
      alt: '-',
      selector: 'company',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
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

  return (
    <div className="page-body">
      <div className="prospect employee">
        <div className="container-fluid">
          <CommonHeader
            tableTitle="Prospect List"
            isAddEnabled
            addModalLabel="Add Prospect"
            setSearchValue={(e) => setParams({ ...params, searchTerm: e })}
            // showFilter
            onAddModalClick={() => setState({ ...State, showAddModal: true })}
            // showExport
            exportTitle="Export"
            exportLoader={false}
          />

          <AddEditModal
            show={showAddModal}
            // isLoading={patchedLoader}
            // handlePatch={handlePatch}
            // customerData={EditData}
            closeModal={() => setState({ ...State, showAddModal: false })}
          />

          <CustomTable
            Sl={true}
            pagination={{ currentPage: params?.page, limit: params?.limit }}
            tableClasses="px-start"
            count={20}
            columns={cols}
            isLoading={false}
            data={prospects}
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

export default Prospects;
