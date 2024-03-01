import React from 'react';
/* eslint-disable react/prop-types */
import Select from 'react-select';

function CustomSelect({
  showIndicator,
  options = [],
  className,
  value,
  onChange,
  ...rest
}) {
  const { isMulti } = { ...rest };

  const fetchValue = () => {
    if (isMulti) {
      return options
        .map((item) => value?.includes(item?.value) && item)
        .filter((item) => item);
    }
    return options.find((option) => option.value === value) || '';
  };

  return (
    <Select
      value={fetchValue()}
      onChange={onChange}
      className={className}
      options={options}
      components={
        showIndicator
          ? {}
          : { DropdownIndicator: () => null, IndicatorSeparator: () => null }
      }
      {...rest}
    />
  );
}

export default CustomSelect;
