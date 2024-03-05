import { useEffect, useState } from 'react';
import CustomTable from '../../components/customTable';
import CommonHeader from '../../components/CommonHeader';
import useActivityReducer from '../../store/ActiviyReducer';
import {
  RenderName,
  DateFormat,
  RenderAction,
  RenderRemarks,
} from './RenderCells';

const ActivityLog = () => {
  const {
    isLoading,
    Activities,
    activityCount,
    getActivities,
    getActivityXlx,
    isLoadingExcel,
  } = useActivityReducer((state) => state);
  const [sortBy, setSortBy] = useState({ val: 'createdAt', order: 'DESC' });

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    searchTerm: '',
    sortBy: sortBy.val,
    sortOrder: sortBy.order,
  });

  useEffect(() => {
    getActivities({ params });
  }, [params]);

  const cols = [
    {
      name: 'Name',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      sort: true,
      thclass: 'tb-head',
      cell: RenderName,
      width: '400',
    },
    {
      name: 'Category',
      selector: 'category',
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      sort: true,
      thclass: 'tb-head',
      width: '300',
    },
    {
      name: 'Action',
      cell: RenderAction,
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      sort: true,
      thclass: 'tb-head',
      width: '300',
    },
    {
      name: 'Remarks',
      cell: RenderRemarks,
      tableClasses: 'table-striped',
      contentClass: 'table-content',
      sort: true,
      thclass: 'tb-head',
      width: '300',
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
  ];

  const sortByOptions = [
    {
      value: 'createdAt',
      label: 'Created At',
    },
    {
      value: 'name',
      label: 'Name',
    },
  ];

  return (
    <div className="page-body">
      <div className="prospect employee">
        <div className="container-fluid">
          <CommonHeader
            tableTitle="Activity List"
            isAddEnabled={false}
            showOnlySort
            showFilter
            sortByOptions={sortByOptions}
            sortBy={sortBy.val}
            setSortBy={(value) => {
              if (value === sortBy.val) {
                return setSortBy(({ val, order }) => ({
                  val,
                  order: order === 'DESC' ? 'ASC' : 'DESC',
                }));
              }
              setSortBy({ val: value, order: 'ASC' });
            }}
            setSearch={(e) => setParams({ ...params, searchTerm: e })}
            onAddModalClick={() => setState({ ...State, showAddModal: true })}
            exportTitle="Export"
            exportLoader={isLoadingExcel}
            showExport
            onExportClick={(e) => {
              let allParams = {
                ...params,
                page: null,
                limit: null,
              };
              if (e === 'excel') {
                allParams = { ...allParams, excelExport: e === 'excel' };
              }
              getActivityXlx({
                params: allParams,
              });
            }}
            exportOption={[{ label: 'Excel', value: 'excel' }]}
          />
        </div>

        <CustomTable
          Sl
          pagination={{ currentPage: params?.page, limit: params?.limit }}
          tableClasses="px-start"
          count={activityCount ?? 10}
          columns={cols}
          isLoading={isLoading}
          data={Activities?.data ?? []}
          onPageChange={(currentPage) =>
            setParams({ ...params, page: currentPage })
          }
          setLimit={(newlimit) =>
            setParams({ ...params, limit: newlimit, page: 1 })
          }
          onSorting={(sortBy) =>
            setParams({
              ...params,
              sortBy,
              sortOrder: params?.sortOrder === -1 ? 1 : -1,
              page: 1,
            })
          }
        />
      </div>
    </div>
  );
};

export default ActivityLog;
