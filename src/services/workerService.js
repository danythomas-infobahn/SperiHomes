import Gateway from '../gateway/gateway';

const postWorker = (data) => Gateway.post('/worker', data);
const getWorker = (params) => Gateway.get('/worker', { params });
const editWorker = (id, data) => Gateway.patch(`worker/${id}`, data);
const deleteWorker = (id) => Gateway.delete(`worker/${id}`);
const uploadWorker = (data) =>
  Gateway.post('/worker/upload', data, {
    headers: { 'Content-Type': 'Multipart/formdata' },
  });

export default {
  postWorker,
  editWorker,
  getWorker,
  deleteWorker,
  uploadWorker,
};
