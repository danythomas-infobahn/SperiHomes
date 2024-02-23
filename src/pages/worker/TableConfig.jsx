import { RenderName } from './RenderCells';

export const cols = [
  {
    name: 'First Name',
    selector: 'firstName',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
    sort: true,
    cell: RenderName,
  },
  {
    name: 'Category',
    selector: 'workerTypeName',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    sort: true,
    thclass: 'tb-head',
  },
  {
    name: 'Phone No.',
    selector: 'phoneNumber',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    sort: true,
    thclass: 'tb-head',
  },
  {
    name: 'Email',
    selector: 'email',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    sort: true,
    thclass: 'tb-head',
  },
];
