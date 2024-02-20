import Gateway from '../gateway/gateway';

const postWorker = (data) => Gateway.post('/worker', { data });
const getWorker = (params) => Gateway.get('/worker', { params });
const editWorker = (id, data) => Gateway.patch(`${id}/worker`, { data });
const deleteWorker = (id, data) => Gateway.patch(`${id}/worker`, { data });

export default {
  postWorker,
  editWorker,
  getWorker,
  deleteWorker,
};
