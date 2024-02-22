import PropTypes from 'prop-types';

const EachInputField = ({ handleChange, label, fieldKey, value }) => {
  return (
    <div className="col">
      <div className="form-floating desig-inp">
        <input
          name={fieldKey}
          type="text"
          className="form-control"
          id="floatingName"
          placeholder="Ronald"
          onChange={handleChange}
          value={value}
        />
        <label htmlFor="floatingInput">{label}</label>
      </div>
    </div>
  );
};

EachInputField.propTypes = {
  handleChange: PropTypes.func,
  label: PropTypes.string,
  fieldKey: PropTypes.string,
  value: PropTypes.string,
};

export default EachInputField;
