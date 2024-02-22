const renderName = (row) => {
  return (
    <>
      <span className="name-letter bg-ltr">JD</span>
      {row?.firstName}&nbsp;
      {row?.lastName}
    </>
  );
};

export const cols = [
  {
    name: 'First Name',
    selector: 'firstName',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
    cell: renderName,
  },
  {
    name: 'Last Name',
    alt: '-',
    selector: 'lastName',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
  },
  {
    name: 'Category',
    selector: 'category',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
  },
  {
    name: 'Phone No.',
    selector: 'phoneNumber',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
  },
  {
    name: 'Email',
    selector: 'email',
    tableClasses: 'table-striped',
    contentClass: 'table-content',
    thclass: 'tb-head',
  },
];
