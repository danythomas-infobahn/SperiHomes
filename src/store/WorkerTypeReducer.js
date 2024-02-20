import { create } from 'zustand';
import useAlertReducer from './AlertReducer';
import WorkerTypeservice from '../services/workerTypeService';

const useWorkerTypeReducer = create((set) => ({
  isLoading: false,
  errorMessage: '',
  successMessage: '',
  WorkerTypes: null,
  createWorkerType: async ({ formData }) => {
    try {
      set({ isLoading: true });
      const { data } = await WorkerTypeservice.postWorkerType(formData);
      set({ successMessage: data.message, isLoading: false });
      const success = useAlertReducer.getState().success;
      success(data && data.message);
    } catch (err) {
      const error = useAlertReducer.getState().error;
      set({
        errorMessage: 'Something went wrong fetching user',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
  getWorkerTypes: async ({ params }) => {
    try {
      set({ isLoading: true });
      const { data } = await WorkerTypeservice.getWorkerType(params);
      set({ WorkerTypes: data.data, isLoading: false });
    } catch (error) {
      set({ errorMessage: error.message, isLoading: false });
    }
  },
  editWorkerType: async ({ id, formData }) => {
    try {
      set({ isLoading: true });
      const { data } = await WorkerTypeservice.editWorkerType(id, formData);
      set({ successMessage: data.message, isLoading: false });
      const success = useAlertReducer.getState().success;
      success(data && data.message);
    } catch (err) {
      const error = useAlertReducer.getState().error;
      set({
        errorMessage: 'Something went wrong editing the WorkerType',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
  deleteWorkerType: async ({ id }) => {
    try {
      set({ isLoading: true });
      const { data } = await WorkerTypeservice.deleteWorkerType(id);
      set({ successMessage: data.message, isLoading: false });
      const success = useAlertReducer.getState().success;
      success(data && data.message);
    } catch (err) {
      const error = useAlertReducer.getState().error;
      set({
        errorMessage: 'Something went wrong deleting the WorkerType',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
}));

export default useWorkerTypeReducer;
