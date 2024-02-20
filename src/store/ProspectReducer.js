import { create } from 'zustand';
import useAlertReducer from './AlertReducer';
import prospectservice from '../services/prospectservice';

const useProspectReducer = create((set) => ({
  isLoading: false,
  errorMessage: '',
  successMessage: '',
  prospects: null,
  createProspect: async ({ formData }) => {
    try {
      set({ isLoading: true });
      const { data } = await prospectservice.prospectValidate(formData);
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
  getProspects: async () => {
    try {
      set({ isLoading: true });
      const { data } = await prospectservice.getProspectValidate();
      set({ prospects: data.data, isLoading: false });
    } catch (error) {
      set({ errorMessage: error.message, isLoading: false });
    }
  },
  editProspect: async ({ id, formData }) => {
    try {
      set({ isLoading: true });
      const { data } = await prospectservice.editProspect(id, formData);
      set({ successMessage: data.message, isLoading: false });
      const success = useAlertReducer.getState().success;
      success(data && data.message);
    } catch (err) {
      const error = useAlertReducer.getState().error;
      set({
        errorMessage: 'Something went wrong editing the prospect',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
  deleteProspect: async (id) => {
    try {
      set({ isLoading: true });
      const { data } = await prospectservice.deleteProspect(id);
      set({ successMessage: data.message, isLoading: false });
      const success = useAlertReducer.getState().success;
      success(data && data.message);
    } catch (err) {
      const error = useAlertReducer.getState().error;
      set({
        errorMessage: 'Something went wrong deleting the prospect',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
}));

export default useProspectReducer;
