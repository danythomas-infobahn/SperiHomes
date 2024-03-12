import moment from 'moment';
import { renderUpdatedBy } from './RenderCells';

export const DateFormat = ({ row, selector }) => {
  const formattedDate = moment(row[selector]).format('DD MMMM YYYY hh:mm A');

  return formattedDate;
};

export const cols = [
  {
    name: 'Worker Type',
    selector: 'name',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    sort: true,
    thclass: 'tb-head',
    width: '300',
  },
  {
    name: 'Worker Count',
    selector: 'workersCount',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    sort: true,
    thclass: 'tb-head',
    width: '200',
  },
  {
    name: 'Created At',
    selector: 'createdAt',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
    sort: true,
    cell: DateFormat,
    width: '400',
  },
  {
    name: 'Modified At',
    selector: 'updatedAt',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
    sort: true,
    cell: DateFormat,
    width: '400',
  },
  {
    name: 'Modified By',
    selector: 'updatedBy',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
    sort: true,
    cell: renderUpdatedBy,
    width: '400',
  },
];
