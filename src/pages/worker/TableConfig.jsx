import { RenderName } from './RenderCells';

export const cols = [
  {
    name: 'Name',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
    sort: true,
    cell: RenderName,
    width: '400',
  },
  {
    name: 'Category',
    selector: 'workerTypeName',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    sort: true,
    thclass: 'tb-head',
    width: '300',
  },
  {
    name: 'Phone No.',
    selector: 'phoneNumber',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    sort: true,
    thclass: 'tb-head',
    width: '200',
  },
  {
    name: 'Email Address',
    selector: 'email',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    sort: true,
    thclass: 'tb-head',
    width: '300',
  },
];
