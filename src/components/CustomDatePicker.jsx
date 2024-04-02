/* eslint-disable react/prop-types */
import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';

import 'react-datepicker/dist/react-datepicker.css';

const CustomDatePicker = ({ className, handleClick, resetDate }) => {
  const [startDate, setStartDate] = useState(null);

  useEffect(() => {
    if (resetDate) {
      setStartDate(null);
    }
  }, [resetDate]);
  return (
    <DatePicker
      selected={startDate}
      dateFormat="dd/MM/yyyy"
      className={className}
      onChange={(date) => {
        setStartDate(date);
        handleClick(date);
      }}
      showMonthDropdown
      showYearDropdown
      placeholderText="DD/MM/YYYY"
    />
  );
};

export default CustomDatePicker;
