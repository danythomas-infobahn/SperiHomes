import Gateway from '../gateway/gateway';

const prospectValidate = (data) => Gateway.post('/prospect', { data });
const getProspectValidate = () => Gateway.get('/prospect');
const editProspect = (id, data) => Gateway.patch(`${id}/prospect`, { data });

export default { prospectValidate, getProspectValidate, editProspect };
