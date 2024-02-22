/* eslint-disable react/prop-types */
import eye from '../../assets/images/eye.svg';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';

export const RenderAction = ({ onEditClick, row, onDeleteClick }) => {
  return (
    <div className="actions">
      <span type="button" className="view">
        <img src={eye} alt="eye" />
      </span>
      <span type="button" onClick={() => onEditClick(row)} className="edit">
        <img src={edit} alt="edit" />
      </span>
      <span type="button" className="delete" onClick={() => onDeleteClick(row)}>
        <img src={trash} alt="delete" />
      </span>
    </div>
  );
};

export const RenderName = ({ row }) => {
  return (
    <>
      <span className="name-letter bg-ltr">
        {row?.firstName?.slice(0, 1)?.toUpperCase()}
        {row?.lastName?.slice(0, 1)?.toUpperCase()}
      </span>
      {row?.firstName}&nbsp;
      {row?.lastName}
    </>
  );
};
