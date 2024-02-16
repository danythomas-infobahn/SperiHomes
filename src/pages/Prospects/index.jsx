import React, { useState } from 'react';
import '../../design/scss/table-common.scss';
import '../../design/scss/dashboard.scss';
import '../../design/scss/sidebar.scss';
import '../../design/scss/prospect-modal.scss';
import '../../design/scss/common.scss';
import eye from '../../assets/images/eye.svg';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';
import search from '../../assets/images/search-normal.svg';
import filter from '../../assets/images/filter.svg';
import create from '../../assets/images/create.svg';
import drop from '../../assets/images/drop-dwn.svg';

import CustomTable from '../../components/customTable';
import Header from '../../structure/Header';

const Prospects = ({ title, buttonText }) => {
  const [params, setParams] = useState({ page: 1, total: 0, limit: 10 });

  const renderName = (row) => {
    return (
      <>
        <span className="name-letter bg-ltr">RH</span>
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
      selector: 'planInfo',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      thclass: 'tb-head',
    },
    {
      name: 'Phone No.',
      selector: 'phone_number',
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

  let dummyData = [
    {
      name: 'John Doe',
      phone_number: '+1234567890',
      email: 'john.doe@example.com',
      planInfo: 'spericorn',
      linksInfo: 5,
    },
    {
      name: 'John Doe',
      phone_number: '+0987654321',
      email: 'jane.smith@example.com',
      planInfo: 'spericorn',
      linksInfo: 3,
    },
    {
      name: 'John Doe',
      phone_number: '+1122334455',
      email: 'alice.johnson@example.com',
      planInfo: 'spericorn',
      linksInfo: 7,
    },
    {
      name: 'John Doe',
      phone_number: '+1234567890',
      email: 'john.doe@example.com',
      planInfo: 'spericorn',
      linksInfo: 5,
    },
    {
      name: 'John Doe',
      phone_number: '+0987654321',
      email: 'jane.smith@example.com',
      planInfo: 'spericorn',
      linksInfo: 3,
    },
    {
      name: 'John Doe',
      phone_number: '+1122334455',
      email: 'alice.johnson@example.com',
      planInfo: 'spericorn',
      linksInfo: 7,
    },
    {
      name: 'John Doe',
      phone_number: '+1234567890',
      email: 'john.doe@example.com',
      planInfo: 'spericorn',
      linksInfo: 5,
    },
    {
      name: 'John Doe',
      phone_number: '+0987654321',
      email: 'jane.smith@example.com',
      planInfo: 'spericorn',
      linksInfo: 3,
    },
    {
      name: 'John Doe ',
      phone_number: '+1122334455',
      email: 'alice.johnson@example.com',
      planInfo: 'spericorn',
      linksInfo: 7,
    },
    {
      name: 'John Doe',
      phone_number: '+1234567890',
      email: 'john.doe@example.com',
      planInfo: 'spericorn',
      linksInfo: 5,
    },
    {
      name: 'John Doe',
      phone_number: '+0987654321',
      email: 'jane.smith@example.com',
      planInfo: 'spericorn',
      linksInfo: 3,
    },
    {
      name: 'John Doe',
      phone_number: '+1122334455',
      email: 'alice.johnson@example.com',
      planInfo: 'spericorn',
      linksInfo: 7,
    },
  ];
  return (
    <div className="page-cont-wrp">
      <div className="dashboard-header">
        <Header />
      </div>
      <div className="page-body">
        <div className="prospect">
          <div className="container-fluid">
            <div className="row">
              <div className="top-sec d-flex">
                <div className="col-md-3">
                  <div className="heading left-sec">{title}</div>
                </div>
                <div className="col-md-9">
                  <div className="right-sec">
                    <div className="search-group mx-2">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search..."
                      />
                      <span className="serach-icon">
                        <img src={search} alt="sch" />
                      </span>
                    </div>
                    <div className="filter mx-2">
                      <button className="btn-common" type="button">
                        <span>
                          <img src={filter} alt="filter" />
                        </span>
                        <span>Filter</span>
                      </button>
                    </div>
                    <div className="create-btn mx-2">
                      <button
                        className="btn-common green-btn"
                        type="button"
                        data-bs-toggle="modal"
                        data-bs-target="#createLeadModal"
                      >
                        <span>
                          <img src={create} alt="img" />
                        </span>{' '}
                        <span>{buttonText}</span>
                      </button>
                    </div>
                    <div className="dropdown d-inline-block mx-2">
                      <button
                        className="btn-common dropdown-toggle"
                        type="button"
                        id="actionDropdown"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        <span>Export</span>{' '}
                        <span>
                          <img src={drop} alt="drop-dwn" />
                        </span>
                      </button>
                      <ul
                        className="dropdown-menu"
                        aria-labelledby="actionDropdown"
                      >
                        <li>
                          <a className="dropdown-item" href="#">
                            Action 1
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#">
                            Action 2
                          </a>
                        </li>
                        <li>
                          <hr className="dropdown-divider" />
                        </li>
                        <li>
                          <a className="dropdown-item" href="#">
                            Another action
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="modal fade"
              id="createLeadModal"
              tabindex="-1"
              aria-labelledby="createLeadModalLabel"
              aria-hidden="true"
            >
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title" id="createLeadModalLabel">
                      Create Lead
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    ></button>
                  </div>
                  <div className="modal-body">
                    <div className="lead-form">
                      <form>
                        <div className="row mb-3">
                          <div className="col">
                            <div className="form-group">
                              <label
                                for="companyName"
                                className="form-label custom-label"
                              >
                                First Name<span>*</span>
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                id="first-name"
                                placeholder="Halton"
                              />
                            </div>
                          </div>
                          <div className="col">
                            <div className="form-group">
                              <label
                                for="email"
                                className="form-label custom-label"
                              >
                                Last Name<span>*</span>
                              </label>
                              <input
                                type="email"
                                className="form-control"
                                id="lastname"
                                placeholder="Luiz"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="row mb-3">
                          <div className="col">
                            <div className="form-group">
                              <label
                                for="companyName"
                                className="form-label custom-label"
                              >
                                Company<span>*</span>
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                id="first-name"
                                placeholder="Artech Realtors"
                              />
                            </div>
                          </div>
                          <div className="col">
                            <div className="form-group">
                              <label
                                for="email"
                                className="form-label custom-label"
                              >
                                Email Address<span>*</span>
                              </label>
                              <input
                                type="email"
                                className="form-control"
                                id="email"
                                placeholder="email@gmail.com"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="row mb-3">
                          <div className="col">
                            <div className="form-group">
                              <label
                                for="companyName"
                                className="form-label custom-label"
                              >
                                Phone <span>*</span>
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                id="first-name"
                                placeholder="0484 23424 2233"
                              />
                            </div>
                          </div>
                          <div className="col"></div>
                        </div>
                        <div className="two-btn">
                          <button type="submit" className="btn-common close ">
                            Close
                          </button>
                          <button
                            type="submit"
                            className="save btn-common green-btn"
                          >
                            Save
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <CustomTable
              Sl={true}
              pagination={{ currentPage: params?.page, limit: params?.limit }}
              tableClasses="px-start"
              count={100}
              columns={cols}
              isLoading
              data={dummyData}
              onPageChange={(currentPage) =>
                setParams({ ...params, page: currentPage })
              }
              setLimit={(newlimit) => setParams({ ...params, limit: newlimit })}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prospects;
