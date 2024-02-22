import Proptypes from 'prop-types';

import eye from '../../assets/images/eye.svg';
import edit from '../../assets/images/edit.svg';
import trash from '../../assets/images/delete.svg';

export const RenderAction = ({ onEditClick, row }) => {
  return (
    <div className="actions">
      <span type="button" className="view">
        <img src={eye} alt="eye" />
      </span>
      <span type="button" onClick={() => onEditClick(row)} className="edit">
        <img src={edit} alt="edit" />
      </span>
      <span type="button" className="delete">
        <img src={trash} alt="delete" />
      </span>
    </div>
  );
};

RenderAction.propTypes = {
  onEditClick: Proptypes.func,
  row: Proptypes.node,
};
