import { create } from 'zustand';
import activityService from '../services/activityLogService';
import { downloadFile } from '../utils/utils';

const useActivityReducer = create((set) => ({
  isLoading: false,
  errorMessage: '',
  successMessage: '',
  Activities: null,
  activityCount: null,
  ActivityExcelUrl: null,
  isLoadingExcel: false,
  getActivities: async ({ params }) => {
    try {
      set({ isLoading: true, isLoading: true });
      const { data } = await activityService.getActivityLogs(params);
      set({
        Activities: data?.data,
        isLoading: false,
        activityCount: data?.data?.totalCount,
      });
    } catch (error) {
      set({ errorMessage: error.message, isLoading: false });
    }
  },
  getActivityXlx: async ({ params }) => {
    try {
      set({ isLoadingExcel: true });
      const { data } = await activityService.getActivityLogs(params);
      set({
        ActivityExcelUrl: data?.url,
        isLoadingExcel: false,
      });

      downloadFile({ link: data?.url, fileName: 'Activity Log' });
    } catch (error) {
      set({ errorMessage: error.message, isLoadingExcel: false });
    }
  },
}));

export default useActivityReducer;
