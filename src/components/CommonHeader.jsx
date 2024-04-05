/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';
import moment from 'moment';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { Collapse } from 'react-bootstrap';
import CustomSelect from './CustomSelect';
// import CustomDateRange from './CustomDateRange';
import drop from '../assets/images/drop-dwn.svg';
import search from '../assets/images/search-normal.svg';
import filter from '../assets/images/filter.svg';
import create from '../assets/images/create.svg';
import closeIconRed from '../assets/images/icon-close.svg';
import CustomDatePicker from './CustomDatePicker';
import '../design/scss/filters.scss';

function CommonHeader({
  onFilterChange,
  tableTitle,
  showFilter,
  showDateRange,
  addModalLabel,
  onAddModalClick,
  hideSearch = false,
  showOnlySort,
  sortBy,
  setSortBy,
  sortByOptions,
  setSearch,
  filterOptions,
  filterValue,
  applyFilter,
  pageFrom,
  isAddEnabled = true,
  bredcrumpTitle,
  showExport,
  onExportClick,
  exportOption = [{ label: 'PDF', value: 'pdf' }],
  exportTitle = 'Export',
  exportLoader = false,
  showImport,
  onImportClick,
  sortOrderOptions,
  sortOrder,
  setSortOrder,
  searchPlaceHolder,
}) {
  const navigate = useNavigate();

  const [openFilter, setOpenFilter] = useState(false);
  const [timer, setTimer] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const [filterCondition, setFilterCondition] = useState({});
  const [loaderState, setLoaderState] = useState('');
  const [resetDate, setResetDate] = useState(Date.now());
  const [filterApplied, setFilterApplied] = useState(false);

  const resetFilter = () => {
    setFilterCondition({});
    setOpenFilter(false);
    applyFilter({});
    setResetDate(Date.now());
  };

  const renderBreadCrumpTitile = (title) => (
    <>
      <div
        className="breadcrumb-item cursor-pointer"
        onClick={() => navigate(-1)}
      >
        <a>{tableTitle}</a>
      </div>
      <div className="heading left-sec" aria-current="page">
        {title}
      </div>
    </>
  );

  useEffect(() => {
    if (pageFrom === 'active') setSearchValue('');
  }, []);

  return (
    <div className="row">
      <div className="top-sec d-flex row mx-0">
        <div className="col-lg-4">
          {bredcrumpTitle ? (
            renderBreadCrumpTitile(bredcrumpTitle)
          ) : (
            <div className="heading left-sec">{tableTitle}</div>
          )}
        </div>
        <div className="col-lg-8">
          <form action="#" className="right-sec">
            {!hideSearch && (
              <div className="search-group mx-2">
                <div className="input-group">
                  <span className="input-group-text pe-0">
                    <img src={search} alt="sch" />
                  </span>
                  <input
                    value={searchValue}
                    onChange={({ target: { value } }) => {
                      setSearchValue(value.trimStart());
                      clearTimeout(timer);
                      const timerSet = setTimeout(() => {
                        setSearch(value?.trimStart());
                      }, 500);
                      setTimer(timerSet);
                    }}
                    type="text"
                    className="form-control"
                    placeholder={searchPlaceHolder || 'Search...'}
                  />
                </div>
              </div>
            )}

            {showFilter && (
              <div className="filter mx-2">
                <button
                  className="btn-common"
                  type="button"
                  onClick={() => {
                    setOpenFilter(!openFilter);
                  }}
                >
                  <span className="pe-1">
                    {/* <img src={filter} alt="filter" /> */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18.75"
                      height="9.5"
                      viewBox="0 0 18.75 9.5"
                    >
                      <g
                        id="Group_181"
                        data-name="Group 181"
                        transform="translate(-2979.25 -1334.75)"
                      >
                        <g
                          id="Group_183"
                          data-name="Group 183"
                          transform="translate(-1)"
                        >
                          <g
                            id="Group_184"
                            data-name="Group 184"
                            transform="translate(-1)"
                          >
                            <path
                              id="Vector"
                              d="M0,0H17.25"
                              transform="translate(2982 1335.5)"
                              fill="none"
                              stroke="currentcolor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                            />
                            <path
                              id="Vector-2"
                              data-name="Vector"
                              d="M0,0H12.917"
                              transform="translate(2984 1339.5)"
                              fill="none"
                              stroke="currentcolor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                            />
                            <path
                              id="Vector-3"
                              data-name="Vector"
                              d="M0,0H8.542"
                              transform="translate(2986 1343.5)"
                              fill="none"
                              stroke="currentcolor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                            />
                          </g>
                        </g>
                      </g>
                    </svg>
                  </span>
                  <span>Filter</span>

                  {Object?.keys(filterCondition)?.length > 0 &&
                    filterApplied && <span className="hasFilter" />}
                </button>
              </div>
            )}

            {showImport && (
              <div className="import mx-2">
                <button
                  className="btn-common"
                  type="button"
                  onClick={onImportClick}
                >
                  <span>Import</span>
                </button>
              </div>
            )}

            {showExport && (
              <div className="dropdown  export-dd d-inline-block mx-2">
                <button
                  className="btn-common dropdown-toggle"
                  type="button"
                  id="actionDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  // onClick={onExportClick}
                  disabled={exportLoader}
                >
                  <span>{exportTitle}</span>

                  <span className="ps-2">
                    {/* <img src={drop} alt="drop-dwn" /> */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="11.011"
                      height="5.908"
                      viewBox="0 0 11.011 5.908"
                    >
                      <path
                        id="Vector"
                        d="M8.89,0,5.231,3.659a1.114,1.114,0,0,1-1.571,0L0,0"
                        transform="translate(1.061 1.061)"
                        fill="none"
                        stroke="currentcolor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>
                </button>
                <ul className="dropdown-menu" aria-labelledby="actionDropdown">
                  {exportOption.map(({ value, label }) => (
                    <li key={label}>
                      <button
                        type="button"
                        className="dropdown-item"
                        onClick={() => {
                          onExportClick(value);
                          setLoaderState(value);
                        }}
                      >
                        {label}
                        {exportLoader && loaderState === value && (
                          <div className="ms-auto">
                            <div
                              className="spinner-border spinner-border-ico spinner-border-sm"
                              role="status"
                            >
                              <span className="visually-hidden">
                                Loading...
                              </span>
                            </div>
                          </div>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {isAddEnabled && (
              <div className="filter-items">
                {/* add filter and export here  */}

                <div className="create-btn mx-2">
                  <button
                    className="btn-common green-btn"
                    type="button"
                    data-bs-toggle="modal"
                    data-bs-target="#createLeadModal"
                    onClick={onAddModalClick}
                  >
                    <span>
                      <img src={create} alt="img" />
                    </span>
                    <span>{addModalLabel}</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
      {showFilter && (
        <div className="page-body">
          {/* <p className="d-inline-flex gap-1">
            <a
              className="btn btn-primary"
              data-bs-toggle="collapse"
              href="#filtersInputs"
              role="button"
              aria-expanded="false"
              aria-controls="filtersInputs"
            >
              Open Filters
            </a>
          </p> */}
          <Collapse
            in={openFilter}
            className={`${openFilter ? 'd-block' : 'd-none'}`}
          >
            <div className="filters-inputs-wrp">
              <div className="row w-100">
                {filterOptions.map(
                  ({
                    fieldName,
                    Options,
                    BE_keyName,
                    fieldType,
                    placeholder,
                  }) => (
                    <React.Fragment key={fieldName}>
                      {!fieldType && (
                        <div className="col-xl  col-lg-6 my-1" key={fieldName}>
                          <div className="form-floating react-select-floating">
                            <CustomSelect
                              classNamePrefix="react-select"
                              className="form-select react-select-container"
                              options={Options}
                              value={filterCondition[BE_keyName]}
                              onChange={({ value }) => {
                                setFilterCondition((prev) => ({
                                  ...prev,
                                  [BE_keyName]: value,
                                }));
                              }}
                              placeholder={placeholder}
                            />
                            <label htmlFor="floatingInput">{fieldName}</label>
                          </div>
                        </div>
                      )}
                      {fieldType === 'date' && (
                        <div className="col-xl  col-lg-6 my-1">
                          <div className="form-floating  react-select-floating">
                            <CustomDatePicker
                              className="form-control"
                              handleClick={(date) =>
                                setFilterCondition((prev) => ({
                                  ...prev,
                                  [BE_keyName]:
                                    moment(date).format('DD/MM/YYYY'),
                                }))
                              }
                              resetDate={resetDate} // Add this line
                            />
                            <label htmlFor="floatingInput">Joining Date</label>
                          </div>
                        </div>
                      )}

                      {/* for search  */}
                      {fieldType === 'search' && (
                        <div className="col-xl  col-lg-6 my-1">
                          <div className="form-floating">
                            <input
                              type="text"
                              className="form-control"
                              value={filterCondition[BE_keyName] || ''}
                              onChange={({ target: { value } }) => {
                                setFilterCondition((prev) => ({
                                  ...prev,
                                  [BE_keyName]: value.trimStart(),
                                }));
                              }}
                              placeholder="search"
                            />
                            <label htmlFor="floatingInput">{fieldName}</label>
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  ),
                )}

                {/* <div className="col-xl  col-lg-6 my-1">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="floatingName"
                      placeholder="Name"
                    />
                    <label htmlFor="floatingInput">Joining Date</label>
                  </div>
                </div> */}

                <div className="col-xl-auto col-lg-12  my-1">
                  <div className="inp-wrp">
                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={() => {
                        applyFilter(filterCondition);

                        setFilterApplied(true);
                      }}
                    >
                      Apply Filter
                    </button>
                    <button
                      className="btn btn-outline-danger"
                      type="button"
                      onClick={resetFilter}
                    >
                      <img src={closeIconRed} alt="close" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Collapse>
        </div>
      )}
    </div>
  );
}

CommonHeader.propTypes = {
  start: PropTypes.isRequired,
  onFilterChange: PropTypes.isRequired,
  tableTitle: PropTypes.isRequired,
  showFilter: PropTypes.isRequired,
  showDateRange: PropTypes.isRequired,
  addModalLabel: PropTypes.isRequired,
  onAddModalClick: PropTypes.isRequired,
  hideSearch: PropTypes.isRequired,
  sortBy: PropTypes.isRequired,
  setSortBy: PropTypes.isRequired,
  sortByOptions: PropTypes.isRequired,
  setSearch: PropTypes.isRequired,
  filterOptions: PropTypes.isRequired,
  filterValue: PropTypes.isRequired,
  applyFilter: PropTypes.isRequired,
  pageFrom: PropTypes.isRequired,
  isAddEnabled: PropTypes.isRequired,
  dates: PropTypes.isRequired,
  handleDateCallback: PropTypes.isRequired,
  bredcrumpTitle: PropTypes.isRequired,
  showOnlySort: PropTypes.isRequired,
  showExport: PropTypes.isRequired,
  onExportClick: PropTypes.isRequired,
  exportTitle: PropTypes.isRequired,
  exportLoader: PropTypes.isRequired,
  exportOption: PropTypes.node,
  showImport: PropTypes.bool,
  onImportClick: PropTypes.node,
  sortOrderOptions: PropTypes.isRequired,
  sortOrder: PropTypes.isRequired,
  setSortOrder: PropTypes.isRequired,
};

export default CommonHeader;
//  {
//    showFilter && (
//      <div className="collapse filter-cover" id="filter">
//        <form action="">
//          <div className="select-otr">
//            {showDateRange && !showOnlySort && (
//              <div className="lft-filter-frm">
//                <div className="input-holder sm-form-col col">
//                  <div className="select-custom remove-drop">
//                    hello
//                    {/* <CustomDateRange
//                         start={dates.start}
//                         end={dates.end}
//                         change={handleDateCallback}
//                       /> */}
//                  </div>
//                </div>
//              </div>
//            )}
//            {!showDateRange && !showOnlySort && (
//              <div className="lft-filter-frm">
//                <div className="input-holder  sm-form-col col">
//                  <div className="select-custom select-custom-react">
//                    <CustomSelect
//                      value={filterValue}
//                      onChange={onFilterChange}
//                      className="form_controler"
//                      options={filterOptions}
//                      placeholder="Select Designation"
//                      isSearchable={false}
//                    />
//                  </div>
//                </div>
//                <div className="filter-btns">
//                  <button
//                    className="btn-fltr"
//                    type="button"
//                    onClick={() => {
//                      onFilterChange({ value: '' });
//                    }}
//                  >
//                    <img src={closeFilterIcon} alt="" />
//                  </button>
//                </div>
//              </div>
//            )}
//            <div className="fltr-right">
//              {showOnlySort && (
//                <div className="input-holder sm-form-col mb-p">
//                  <div className="select-custom select-custom-react sort-select-box sort-select">
//                    <span className="sort">Sort By </span>
//                    <CustomSelect
//                      className="form_controler"
//                      options={sortByOptions}
//                      placeholder={sortBy}
//                      value={sortBy}
//                      onChange={({ value }) => setSortBy(value)}
//                      isSearchable={false}
//                    />
//                  </div>
//                </div>
//              )}
//              {sortOrderOptions && (
//                <div className="input-holder sm-form-col mb-p">
//                  <div className="select-custom select-custom-react sort-select-box sort-select">
//                    <span className="sort">Sort Order </span>
//                    <CustomSelect
//                      className="form_controler"
//                      options={sortOrderOptions}
//                      placeholder={sortOrder}
//                      value={sortOrder}
//                      onChange={({ value }) => setSortOrder(value)}
//                      isSearchable={false}
//                    />
//                  </div>
//                </div>
//              )}
//            </div>
//          </div>
//        </form>
//      </div>
//    );
//  }
