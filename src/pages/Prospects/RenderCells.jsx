import Proptypes from 'prop-types';

import eye from '../../assets/images/eye.svg';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';
import { getInitials } from '../../utils/utils';

export const RenderName = ({ row }) => {
  return (
    <>
      <span className="name-letter bg-ltr">{getInitials(row.name)}</span>
      {row.name}
    </>
  );
};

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

RenderAction.propTypes = {
  onEditClick: Proptypes.func,
  onDeleteClick: Proptypes.func,
  row: Proptypes.node,
};

RenderName.propTypes = {
  row: Proptypes.node,
};
