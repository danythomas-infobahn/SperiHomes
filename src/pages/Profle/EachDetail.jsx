import PropTypes from 'prop-types';

const EachDetail = ({ icon, label, value }) => {
  return (
    <div className="top-img col">
      <div className="imag-sec">
        <span className="icon me-1">
          <img src={icon} alt="last_name" />
        </span>
        <span className="details">{label}</span>
      </div>
      <div className="text-sec">{value}</div>
    </div>
  );
};

EachDetail.propTypes = {
  icon: PropTypes.node,
  label: PropTypes.string,
  value: PropTypes.string,
};

export default EachDetail;
