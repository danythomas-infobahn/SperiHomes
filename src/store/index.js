import { configureStore } from '@reduxjs/toolkit';

import { alertReducer, name as alertReducerName } from './slices/alert';
import { loginReducers, name as authReducerName } from './slices/auth';

export const store = configureStore({
  reducer: {
    [alertReducerName]: alertReducer,
    [authReducerName]: loginReducers,
  },
});

export * from './slices/auth/thunks/loginEmailandPass';
export * from './slices/auth/thunks/doLogout';
