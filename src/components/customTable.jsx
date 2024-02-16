import React, { useEffect, useState } from 'react';
import CustomLoader from './CustomLoader';
// // import NoTableData from './NoTableData';
import '../design/scss/table-common.scss';
import '../design/scss/dashboard.scss';
import '../design/scss/sidebar.scss';
import '../design/scss/prospect-modal.scss';
import '../design/scss/common.scss';

import nextIcon from '../assets/images/drop-dwn.svg';
import prevIcon from '../assets/images/drop-dwn.svg';
import sort from '../assets/images/sort.svg';

export default function CustomTable({
  data = [],
  columns = [],
  tableClasses = '',
  pagination: { currentPage = 1, limit = 10 },
  onPageChange,
  count,
  isLoading,
  setLimit,
  showLoader,
  onView,
  Sl,
}) {
  const [tempCount, setTempCount] = useState(0);

  const [slNo, setSlNo] = useState(1);

  useEffect(() => {
    if (currentPage === 1) setSlNo(1);
  }, [currentPage]);

  useEffect(() => {
    if (!isLoading) {
      setTempCount(count || 0);
    }
  }, [count, isLoading]);
  const totalPages = () => (tempCount ? Math.ceil(tempCount / limit) : 0);
  const renderPagination = () => {
    const onPrevClicked = () => {
      if (currentPage === 1) {
        return;
      }
      const start = (currentPage - 2) * limit + 1;
      setSlNo(start);
      onPageChange(currentPage - 1);
    };

    const onNextClicked = () => {
      if (currentPage === totalPages()) {
        return;
      }
      const start = currentPage * limit + 1;
      setSlNo(start);
      onPageChange(currentPage + 1);
    };

    const onPageNumberClick = (index) => {
      if (currentPage === index) {
        return;
      }
      const start = (index - 1) * limit + 1;
      setSlNo(start);
      onPageChange(index);
    };

    const numbersToShow = () => {
      const pageNumbers = [];
      for (let index = 1; index <= totalPages(); index += 1) {
        const condition =
          index === 1 ||
          index === totalPages() ||
          Math.abs(currentPage - index) < 3 ||
          index === currentPage;
        if (condition) pageNumbers.push(index);
      }
      return pageNumbers;
    };

    const renderPageStart = () => {
      if (currentPage === 1) return 1;
      return limit * (currentPage - 1) + 1;
    };
    const renderPageEnd = () => {
      if (isLoading) return ' ';
      if (limit * currentPage > count) return count;
      return limit * currentPage;
    };
    if (!data?.length && !isLoading) return null;

    return (
      <div className="container custom-container">
        <div className="show-per-page">
          <span>Rows per page</span>
          <div className="select-custom">
            <select
              className=""
              value={limit}
              onChange={(e) => {
                setLimit(e.target.value);
              }}
            >
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>
        {!!count && (
          <div className="result-txt">{`Showing ${renderPageStart()} to ${renderPageEnd()} of ${count} entries`}</div>
        )}
        <nav aria-label="page nav" className="pagenationItems">
          <ul className="pagination">
            <li
              className="page-item prevPage"
              onClick={() => {
                if (currentPage !== 1) onPrevClicked();
              }}
            >
              <a
                className={`page-link cursor-pointer ${
                  currentPage === 1 ? 'link-disabled' : ''
                }`}
                aria-label="Previous"
              >
                <img src={prevIcon} alt="" />
              </a>
            </li>
            {numbersToShow().map((num) => (
              <React.Fragment key={`pg${num}`}>
                {num > 1 && !numbersToShow().includes(num - 1) && (
                  <a className="page-link cursor-pointer link-dots"> ... </a>
                )}
                <li
                  className="page-item"
                  onClick={() => onPageNumberClick(num)}
                >
                  <a
                    className={`page-link cursor-pointer ${
                      num === currentPage ? 'active' : ''
                    }`}
                  >
                    {num}
                  </a>
                </li>
              </React.Fragment>
            ))}
            <li
              className="page-item nextPage"
              onClick={() => {
                if (currentPage !== totalPages()) onNextClicked(currentPage);
              }}
            >
              <a
                className={`page-link cursor-pointer ${
                  currentPage === totalPages() ? 'link-disabled' : ''
                }`}
                aria-label="Next"
              >
                <img src={nextIcon} alt="" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    );
  };
  return (
    <div className="table-wrapper table-responsive">
      <table className={`table table-striped`}>
        {data.length > 0 && (
          <thead>
            <tr>
              {Sl && <th width="100">Sl.No</th>}
              {columns?.map(({ thclass, name, titleClasses = '', thProps }) => (
                <th scope="col" key={`head${name}`} {...thProps}>
                  <div className={`${thclass} d-inline`}>{name}</div>
                  <span class="sort">
                    <img src={sort} alt="sort" />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
        )}
        {showLoader && <CustomLoader columns={columns} limit={limit} />}
        {isLoading && !data?.length ? (
          <CustomLoader columns={columns} limit={limit} />
        ) : !data?.length ? (
          {
            /* <NoTableData columns={columns} /> */
          }
        ) : (
          !showLoader && (
            <tbody>
              {data?.map((row, index) => (
                <tr key={`row${row.id} `}>
                  {Sl && <td>{index + slNo}</td>}
                  {columns?.map(
                    ({
                      selector,
                      cell,
                      colClassName = '',
                      contentClass = '',
                      notView,
                    }) =>
                      cell ? (
                        <>
                          <td
                            key={`cell${selector}`}
                            onClick={() => {
                              if (notView || !onView) return;
                              onView(row);
                            }}
                          >
                            <div className={contentClass}>
                              {cell(row, index, selector)}
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td
                            className={`${colClassName}${
                              !notView && onView ? ' cursor-pointer' : ''
                            }`}
                            key={`cell${selector}`}
                            onClick={() => {
                              if (notView || !onView) return;
                              onView(row);
                            }}
                          >
                            {row[selector]}
                          </td>
                        </>
                      )
                  )}
                </tr>
              ))}
            </tbody>
          )
        )}
      </table>
      {/* {renderPagination() || null} */}
    </div>
  );
}
