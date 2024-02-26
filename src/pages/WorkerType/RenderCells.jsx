/* eslint-disable react/prop-types */
// import eye from '../../assets/images/eye.svg';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';
import useAlertReducer from '../../store/AlertReducer';

export const RenderAction = ({ onEditClick, row, onDeleteClick }) => {
  const { error } = useAlertReducer.getState();
  return (
    <div className="actions">
      {/* <span type="button" className="view">
        <img src={eye} alt="eye" />
      </span> */}
      <span type="button" onClick={() => onEditClick(row)} className="edit">
        <img src={edit} alt="edit" />
      </span>
      {row?.workersCount <= 0 && (
        <span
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
  );
};
