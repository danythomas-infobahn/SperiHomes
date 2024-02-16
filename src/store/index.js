import { configureStore } from '@reduxjs/toolkit';

import { alertReducer, name as alertReducerName } from './slices/alert';
import { authReducer, name as authReducerName } from './slices/auth';

export const store = configureStore({
  reducer: {
    [alertReducerName]: alertReducer,
    [authReducerName]: authReducer,
  },
});

export * from './slices/auth/thunks/doLogin';
export * from './slices/auth/thunks/doLogout';
