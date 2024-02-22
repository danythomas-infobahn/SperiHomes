import { create } from 'zustand';
import useAlertReducer from './AlertReducer';
import employeeService from '../services/employeeService';

const useEmployeeReducer = create((set) => ({
  isLoading: false,
  errorMessage: '',
  successMessage: '',
  employees: null,
  addEmployee: async ({ formData }) => {
    try {
      set({ isLoading: true });
      const { data } = await employeeService.addEmployee(formData);
      set({ successMessage: data.message, isLoading: false });
      const { success } = useAlertReducer.getState();
      success(data && data.message);
    } catch (err) {
      const { error } = useAlertReducer.getState();
      set({
        errorMessage: 'Something went wrong with adding an employee',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
  fetchEmployee: async () => {
    try {
      set({ isLoading: true });
      const { data } = await employeeService.fetchEmployee();
      set({ employees: data.data, isLoading: false });
    } catch (error) {
      set({ errorMessage: error.message, isLoading: false });
    }
  },
  updateEmployee: async ({ id, formData }) => {
    try {
      set({ isLoading: true });
      const { data } = await employeeService.updateEmployee(id, formData);
      set({ successMessage: data.message, isLoading: false });
      const { success } = useAlertReducer.getState();
      success(data && data.message);
    } catch (err) {
      const { error } = useAlertReducer.getState();
      set({
        errorMessage: 'Something went wrong editing the employee',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
  deleteProspect: async (id) => {
    try {
      set({ isLoading: true });
      const { data } = await employeeService.deleteEmployee(id);
      set({ successMessage: data.message, isLoading: false });
      const { success } = useAlertReducer.getState();
      success(data && data.message);
    } catch (err) {
      const { error } = useAlertReducer.getState();
      set({
        errorMessage: 'Something went wrong deleting the employee',
        isLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
}));

export default useEmployeeReducer;
