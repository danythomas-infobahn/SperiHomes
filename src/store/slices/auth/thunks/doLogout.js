import { createAsyncThunk } from '@reduxjs/toolkit';
import { loginActions } from '../index';
import { removeItem } from '../../../../helpers/localStorage';

const auth_doLogout = createAsyncThunk(
  'auth/logout',
  function (payload, { dispatch }) {
    dispatch(
      loginActions.setAuth({
        userProfile: null,
        auth: null,
        successMessage: '',
        isLoggedIn: false,
      })
    );
    removeItem('accessToken');
  }
);

export { auth_doLogout };
