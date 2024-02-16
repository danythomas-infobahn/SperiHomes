import { createAsyncThunk } from '@reduxjs/toolkit';
import _ from 'lodash';

import { alertActions } from '../../alert/index';
import AuthService from '../../../../services/authService';
import { loginActions } from '../index';
import { setItem } from '../../../../helpers/localStorage';
import { encryptAccessToken } from '../../../../utils/encryptionUtils';

export const loginWithGoogle = createAsyncThunk(
  'auth/google-signin',
  async function ({ token, tokenType }, { dispatch }) {
    dispatch(alertActions.clear());

    try {
      const response = await AuthService.googleLoginValidate(
        token.access_token,
        tokenType
      );
      const { data, message: successMessage } = response.data;

      const encryptedAccessToken =
        data?.token?.accessToken &&
        encryptAccessToken(
          data?.token?.accessToken,
          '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'
        );
      if (!encryptedAccessToken) throw new Error('Something went wrong');
      dispatch(
        loginActions.setAuth({
          data,
          successMessage,
        })
      );
    } catch (error) {
      const errorMessage = _.isString(error)
        ? error?.message ?? 'Something went wrong.'
        : error?.message ?? error.response.data.message;
      dispatch(loginActions.setErrorMessage(errorMessage));
    }
  }
);
