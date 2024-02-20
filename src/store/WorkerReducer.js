import { create } from 'zustand';
import useAlertReducer from './AlertReducer';
import Workerservice from '../services/workerService';

const useWorkerReducer = create((set) => ({
  isLoading: false,
  errorMessage: '',
  successMessage: '',
  Workers: null,
  workerCount: null,
  createWorker: async ({ formData }) => {
    try {
      set({ isLoading: true });
      const { data } = await Workerservice.postWorker(formData);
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
  getWorkers: async ({ params }) => {
    try {
      set({ isLoading: true });
      const { data } = await Workerservice.getWorker(params);
      set({
        Workers: data.data,
        isLoading: false,
        workerCount: data?.totalCount,
      });
    } catch (error) {
      set({ errorMessage: error.message, isLoading: false });
    }
  },
  editWorker: async ({ id, formData }) => {
    try {
      set({ isLoading: true });
      const { data } = await Workerservice.editWorker(id, formData);
      set({ successMessage: data.message, isLoading: false });
      const success = useAlertReducer.getState().success;
      success(data && data.message);
    } catch (err) {
      const error = useAlertReducer.getState().error;
      set({
        errorMessage: 'Something went wrong editing the Worker',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
  deleteWorker: async ({ id }) => {
    try {
      set({ isLoading: true });
      const { data } = await Workerservice.deleteWorker(id);
      set({ successMessage: data.message, isLoading: false });
      const success = useAlertReducer.getState().success;
      success(data && data.message);
    } catch (err) {
      const error = useAlertReducer.getState().error;
      set({
        errorMessage: 'Something went wrong deleting the Worker',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
}));

export default useWorkerReducer;
