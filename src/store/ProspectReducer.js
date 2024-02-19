import { create } from 'zustand';
import userService from '../services/userService';
import useAlertReducer from './AlertReducer';

const useProspectReducer = create((set) => ({
  isLoading: false,
  errorMessage: '',
  successMessage: '',
  createProspect: async ({ currentPassword, newPassword }) => {
    try {
      set({ isLoading: true });
      const { data } = await userService.changePasswordValidate(
        currentPassword,
        newPassword
      );
      set({ isLoading: false });
      const success = useAlertReducer.getState().success;
      success(data && data.message);
    } catch (err) {
      const error = useAlertReducer.getState().error;
      set({
        errorMessage: 'Something went wrong fetching user',
        isLoginLoading: false,
      });
      error(err?.response?.data?.message ?? err.message);
    }
  },
}));

export default useProspectReducer;
