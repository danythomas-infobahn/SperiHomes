import Gateway from '../gateway/gateway';

const postWorkerType = (data) => Gateway.post('/workerType', { data });
const getWorkerType = (params) => Gateway.get('/workerType', { params });
const editWorkerType = (id, data) =>
  Gateway.patch(`${id}/workerType`, { data });
const deleteWorkerType = (id, data) =>
  Gateway.patch(`${id}/workerType`, { data });

export default {
  postWorkerType,
  editWorkerType,
  getWorkerType,
  deleteWorkerType,
};
