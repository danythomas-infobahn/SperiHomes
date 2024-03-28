/* eslint-disable react/prop-types */
import moment from 'moment';

import { getInitials } from '../../utils/utils';

export const RenderName = ({ row }) => {
  return (
    <>
      <span className="name-letter bg-ltr">
        {getInitials(
          `${row?.createdBy?.firstName} ${row?.createdBy?.lastName}`,
        )}
      </span>
      {row?.createdBy?.firstName}&nbsp;
      {row?.createdBy?.lastName}
    </>
  );
};

export const RenderAction = ({ row }) => {
  return <div className="">{row?.fields?.action}</div>;
};

export const RenderRemarks = ({ row }) => {
  return <div className="">{row?.fields?.remarks}</div>;
};

export const DateFormat = ({ row, selector }) => {
  const formattedDate = moment(row[selector]).format('DD MMMM YYYY hh:mm a');
  return formattedDate;
};
