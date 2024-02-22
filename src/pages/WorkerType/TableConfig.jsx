import moment from 'moment';

export const DateFormat = ({ row, index, selector }) => {
  const formattedDate = moment(row[selector]).format('DD MMMM YYYY hh:mm a');

  return formattedDate;
};

export const cols = [
  {
    name: 'Worker Type',
    selector: 'name',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
  },
  {
    name: 'Created At',
    selector: 'createdAt',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
    cell: DateFormat,
  },
  {
    name: 'Worker Count',
    selector: 'workersCount',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
  },
];
