import Proptypes from 'prop-types';
import { Tooltip } from 'react-tooltip';
import moment from 'moment';

import eye from '../../assets/images/eye.svg';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';
import arrowDown from '../../assets/images/arrow-down.svg';
import { getInitials } from '../../utils/utils';

export const RenderName = ({ row }) => {
  return (
    <>
      <span className="name-letter bg-ltr">{getInitials(row.name)}</span>
      <span className="text-capitalize">{row.name}</span>
    </>
  );
};

export const RenderAction = ({ onEditClick, row, onDeleteClick }) => {
  return (
    <>
      <Tooltip id="view" place="bottom" content="View" />
      <Tooltip id="edit" place="bottom" content="Edit" />
      <Tooltip id="delete" place="bottom" content="Delete" />
      <div className="actions">
        <span data-tooltip-id="view" type="button" className="view">
          <img src={eye} alt="eye" />
        </span>
        <span
          data-tooltip-id="edit"
          type="button"
          onClick={() => onEditClick(row)}
          className="edit"
        >
          <img src={edit} alt="edit" />
        </span>
        <span
          data-tooltip-id="delete"
          type="button"
          className="delete"
          onClick={() => onDeleteClick(row)}
        >
          <img src={trash} alt="delete" />
        </span>
      </div>
    </>
  );
};

export const changeStatus = ({ row, handleClick, Options }) => {
  return (
    <div className="btn-group  dropend tableStat-dd">
      <button
        type="button"
        className="btn btn-secondary dropdown-toggle"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <span
          className={`txt ${row.status === 'inactive' ? 'text-danger' : ''}`}
        >
          {Options?.find(({ value }) => value === row.status)?.label}
        </span>
        <span className="arrow">
          <img src={arrowDown} alt="dropd" />
        </span>
      </button>
      <ul className="dropdown-menu">
        {Options?.filter(({ value }) => value !== row.status)?.map(
          ({ value, label }) => (
            <li key={label}>
              <span
                className={`link-item ${value === 'active' ? 'active' : 'blocked'}`}
                type="button"
                onClick={() => handleClick(value)}
              >
                {label}
              </span>
            </li>
          ),
        )}
      </ul>
    </div>
  );
};

export const DateFormat = ({ row, selector }) => {
  const formattedDate = moment(row[selector]).format('DD MMMM YYYY hh:mm A');
  return formattedDate;
};

export const renderUpdatedBy = ({ row: { updatedBy } }) => {
  if (!(updatedBy?.firstName || updatedBy?.lastName)) return '-';
  return (
    <span className="text-capitalize">
      {updatedBy?.firstName} {updatedBy?.lastName}
    </span>
  );
};

RenderAction.propTypes = {
  onEditClick: Proptypes.func,
  onDeleteClick: Proptypes.func,
  row: Proptypes.node,
};

RenderName.propTypes = {
  row: Proptypes.node,
};

renderUpdatedBy.propTypes = {
  row: Proptypes.node,
};

changeStatus.propTypes = {
  row: Proptypes.node,
  handleClick: Proptypes.node,
  Options: Proptypes.node,
};
