import { createAsyncThunk } from '@reduxjs/toolkit';
import _ from 'lodash';

import { alertActions } from '../../alert/index';
import AuthService from '../../../../services/authService';
import { loginActions } from '../index';
import { setItem } from '../../../../helpers/localStorage';
import { encryptAccessToken } from '../../../../utils/encryptionUtils';

export const loginWithEmailandPass = createAsyncThunk(
  'auth/signin',
  async function ({ email, password }, { dispatch }) {
    dispatch(alertActions.clear());
    try {
      const response = await AuthService.doLoginValidate(email, password);
      const { data, message: successMessage } = response.data;
      const { userData, token } = data;

      const encryptedAccessToken =
        token.accessToken &&
        encryptAccessToken(
          token.accessToken,
          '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'
        );

      if (!encryptedAccessToken) {
        throw new Error('Something went wrong');
      }
      setItem('accessToken', encryptedAccessToken);
      dispatch(alertActions.success(successMessage));

      dispatch(
        loginActions.setAuth({
          data,
          successMessage,
        })
      );
    } catch (error) {
      const errorMessage = _.isString(error)
        ? error.message ?? 'Something went wrong.'
        : error.message ?? error.response.data.message;
      dispatch(alertActions.error(errorMessage));

      dispatch(loginActions.setErrorMesage(errorMessage));
    }
  }
);
