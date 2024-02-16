import Gateway from '../gateway/gateway';

const doLoginValidate = (email, password) =>
  Gateway.post('auth/signin', { email, password });

const googleLoginValidate = (idToken, tokenType) =>
  Gateway.post('auth/google-signin', {
    idToken,
    tokenType,
  });

export default { doLoginValidate, googleLoginValidate };
