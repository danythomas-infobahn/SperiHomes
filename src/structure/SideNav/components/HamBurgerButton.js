import PropTypes from "prop-types";

const HamBurgerButton = ({ onCLick }) => {
  return (
    <button className="btn btn-hamburg" type="button" onClick={onCLick}>
      <span />
      <span />
      <span />
    </button>
  );
};

HamBurgerButton.propTypes = {
  onCLick: PropTypes.func,
};

export default HamBurgerButton;
