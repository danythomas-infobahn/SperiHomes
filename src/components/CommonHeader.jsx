/* eslint-disable react/prop-types */
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
// import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
// import CustomDateRange from './CustomDateRange';
import addIcon from '../../assets/img/icon-add.svg';
import filterIcon from '../../assets/img/icon-filter.svg';
import closeFilterIcon from '../../assets/img/close-filter.svg';
import CustomSelect from './CustomSelect';

function CommonHeader({
  onFilterChange,
  tableTitle,
  showFilter,
  showDateRange,
  addModalLabel,
  onAddModalClick,
  hideSearch = false,
  sortBy,
  setSortBy,
  sortByOptions,
  setSearch,
  filterOptions,
  filterValue,
  pageFrom,
  isAddEnabled = true,
  //   dates,
  //   handleDateCallback,
  bredcrumpTitle,
  showOnlySort,
  showExport,
  onExportClick,
  exportTitle = 'Export',
  exportLoader = false,
  sortOrderOptions,
  sortOrder,
  setSortOrder,
  searchPlaceHolder,
}) {
  const navigate = useNavigate();

  //   const location = useLocation();
  const [timer, setTimer] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  //   const { searchValue: proposalSearch } = useSelector(
  //     (state) => state.getProposalReducer
  //   );

  const renderBreadCrumpTitile = (title) => (
    <>
      <div
        className="breadcrumb-item cursor-pointer"
        onClick={() => navigate(-1)}
      >
        <a>{tableTitle}</a>
      </div>
      <div className="breadcrumb-item active" aria-current="page">
        {title}
      </div>
    </>
  );
  //   useEffect(() => {
  //     if (location.pathname?.includes('proposals'))
  //       setSearchValue(proposalSearch);
  //   }, [proposalSearch]);

  useEffect(() => {
    if (pageFrom === 'active') setSearchValue('');
  }, []);

  return (
    <>
      <div className="heading-cvr">
        <div className="heading ms-1">
          {bredcrumpTitle ? renderBreadCrumpTitile(bredcrumpTitle) : tableTitle}
        </div>
        <div className="rgt-scnt controls">
          <form action="#" className="headingForm">
            {!hideSearch && (
              <div className="input-wrp search">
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
                  className="form-control searchInput"
                  placeholder={searchPlaceHolder || 'Search'}
                />
              </div>
            )}
            {showFilter && (
              <div className="input-wrp dropdown">
                <button
                  className="btn btn-filter"
                  type="button"
                  data-bs-toggle="collapse"
                  href="#filter"
                  aria-expanded="false"
                  aria-controls="filter"
                >
                  <span className="txt">Filter</span>
                  <span className="ico">
                    <img src={filterIcon} alt="Filter" />
                  </span>
                </button>
              </div>
            )}
            {showExport && (
              <div className="input-wrp">
                <button
                  type="button"
                  className="btn btn-add"
                  data-bs-toggle="modal"
                  data-bs-target="#Add-Employee"
                  onClick={onExportClick}
                  disabled={exportLoader}
                >
                  <span className="txt">{exportTitle}</span>
                  {!exportLoader ? (
                    <span className="ico">
                      <i
                        className="fa-solid fa-file-export"
                        style={{ color: '#fffffff' }}
                      />
                    </span>
                  ) : (
                    <Spinner
                      size="sm"
                      as="span"
                      animation="border"
                      variant="light"
                      aria-hidden="true"
                      className="custom-spinner"
                    />
                  )}
                </button>
              </div>
            )}
            {isAddEnabled && (
              <div className="input-wrp">
                <button
                  type="button"
                  className="btn btn-add"
                  data-bs-toggle="modal"
                  data-bs-target="#Add-Employee"
                  onClick={onAddModalClick}
                >
                  <span className="txt">{addModalLabel}</span>
                  <span className="ico">
                    <img src={addIcon} alt="add" />
                  </span>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
      {showFilter && (
        <div className="collapse filter-cover" id="filter">
          <form action="">
            <div className="select-otr">
              {showDateRange && !showOnlySort && (
                <div className="lft-filter-frm">
                  <div className="input-holder sm-form-col col">
                    <div className="select-custom remove-drop">
                      hello
                      {/* <CustomDateRange
                        start={dates.start}
                        end={dates.end}
                        change={handleDateCallback}
                      /> */}
                    </div>
                  </div>
                </div>
              )}
              {!showDateRange && !showOnlySort && (
                <div className="lft-filter-frm">
                  <div className="input-holder  sm-form-col col">
                    <div className="select-custom select-custom-react">
                      <CustomSelect
                        value={filterValue}
                        onChange={onFilterChange}
                        className="form_controler"
                        options={filterOptions}
                        placeholder="Select Designation"
                        isSearchable={false}
                      />
                    </div>
                  </div>
                  <div className="filter-btns">
                    <button
                      className="btn-fltr"
                      type="button"
                      onClick={() => {
                        onFilterChange({ value: '' });
                      }}
                    >
                      <img src={closeFilterIcon} alt="" />
                    </button>
                  </div>
                </div>
              )}
              <div className="fltr-right">
                {showOnlySort && (
                  <div className="input-holder sm-form-col mb-p">
                    <div className="select-custom select-custom-react sort-select-box sort-select">
                      <span className="sort">Sort By </span>
                      <CustomSelect
                        className="form_controler"
                        options={sortByOptions}
                        placeholder={sortBy}
                        value={sortBy}
                        onChange={({ value }) => setSortBy(value)}
                        isSearchable={false}
                      />
                    </div>
                  </div>
                )}
                {sortOrderOptions && (
                  <div className="input-holder sm-form-col mb-p">
                    <div className="select-custom select-custom-react sort-select-box sort-select">
                      <span className="sort">Sort Order </span>
                      <CustomSelect
                        className="form_controler"
                        options={sortOrderOptions}
                        placeholder={sortOrder}
                        value={sortOrder}
                        onChange={({ value }) => setSortOrder(value)}
                        isSearchable={false}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      )}
    </>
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
  sortOrderOptions: PropTypes.isRequired,
  sortOrder: PropTypes.isRequired,
  setSortOrder: PropTypes.isRequired,
};

export default CommonHeader;
