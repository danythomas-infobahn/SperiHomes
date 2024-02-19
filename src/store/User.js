import { create } from 'zustand';
import userService from '../services/userService';
import { getAuthData } from '../helpers/localStorage';

const useUserReducer = create((set) => ({
  isLoading: false,
  errorMessage: '',
  successMessage: '',
  changePassword: async ({ currentPassword, newPassword }) => {
    try {
      set({ isLoading: true });
      const { data } = await userService.changePasswordValidate(
        currentPassword,
        newPassword
      );
      console.log('response', data);
      set({ isLoading: false });
      alert(data.message);
    } catch (error) {
      set({
        errorMessage: 'Something went wrong fetching user',
        isLoginLoading: false,
      });
    }
  },
}));

export default useUserReducer;
