import Gateway from '../gateway/gateway';

// fetch all activity logs
const getActivityLogs = (params) => Gateway.get('/activity', { params });

export default {
  getActivityLogs,
};
