/* eslint-disable react/prop-types */
import { Tooltip } from 'react-tooltip';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';
import useAlertReducer from '../../store/AlertReducer';

export const RenderAction = ({ onEditClick, row, onDeleteClick }) => {
  const { error } = useAlertReducer.getState();
  return (
    <>
      <Tooltip id="edit" place="bottom" content="Edit" />
      <Tooltip id="delete" place="bottom" content="Delete" />
      <div className="actions">
        <span
          data-tooltip-id="edit"
          type="button"
          onClick={() => onEditClick(row)}
          className="edit"
        >
          <img src={edit} alt="edit" />
        </span>
        {row?.workersCount <= 0 && (
          <span
            data-tooltip-id="delete"
            type="button"
            onClick={() => {
              if (row?.workersCount > 0) {
                error(
                  'The selected worker type is already allocated to someone. Please unallocate to continue.',
                );
              } else {
                onDeleteClick(row);
              }
            }}
            className="delete"
          >
            <img src={trash} alt="delete" />
          </span>
        )}
      </div>
    </>
  );
};

export const renderUpdatedBy = ({ row: { updatedBy } }) => {
  if (!(updatedBy?.firstName || updatedBy?.lastName)) return '-';
  return (
    <span className="text-capitalize">
      {updatedBy?.firstName} {updatedBy?.lastName}
    </span>
  );
};
