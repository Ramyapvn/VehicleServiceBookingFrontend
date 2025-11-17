import userApi from './api';

export const getAllUsers = () => userApi.get('/User/all-users'); 


export const getProfile = () => userApi.get('/User/me');
export const updateProfile = (data) => userApi.put('/User/update', data);