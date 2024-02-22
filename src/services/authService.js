import Gateway from '../gateway/gateway';

const doLoginValidate = (email, password) =>
  Gateway.post('auth/signin', { email, password });

const googleLoginValidate = (idToken, tokenType) =>
  Gateway.post('auth/google-signin', {
    idToken,
    tokenType,
  });

const getUserProfile = () => Gateway.get('user/profile');

export default { doLoginValidate, googleLoginValidate, getUserProfile };
