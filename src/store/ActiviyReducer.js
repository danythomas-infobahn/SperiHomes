import { create } from 'zustand';
import activityService from '../services/activityLogService';

const useActivityReducer = create((set) => ({
  isLoading: false,
  errorMessage: '',
  successMessage: '',
  Activities: null,
  activityCount: null,

  getActivities: async ({ params }) => {
    try {
      set({ isLoading: true, isLoading: true });
      const { data } = await activityService.getActivityLogs(params);
      set({
        Activities: data?.data,
        isLoading: false,
        activityCount: data?.totalCount,
      });
    } catch (error) {
      set({ errorMessage: error.message, isLoading: false });
    }
  },
}));

export default useActivityReducer;
