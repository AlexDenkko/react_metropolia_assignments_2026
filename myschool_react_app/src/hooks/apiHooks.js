import {useEffect, useState} from 'react';
import fetchData from '../utils/fetchData';

const mediaApi = import.meta.env.VITE_MEDIA_API;
const authApi = import.meta.env.VITE_AUTH_API;

const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const getMedia = async () => {
      try {
        const media = await fetchData(mediaApi + '/media');
        const items = await Promise.all(media.map(async (item) => {
          try {
            const result = await fetchData(authApi + '/users/' + item.user_id);
            return {...item, username: result.user?.username ?? result.username ?? 'Unknown'};
          } catch {
            return {...item, username: 'Unknown'};
          }
        }));
        if (active) setMediaArray(items);
      } catch (err) {
        if (active) setError(err.message);
      }
    };
    getMedia();
    return () => { active = false; };
  }, []);

  return {mediaArray, error};
};

const useAuthentication = () => {
  const postLogin = async (inputs) => fetchData(authApi + '/auth/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(inputs),
  });
  return {postLogin};
};

const getUserByToken = async (token) => fetchData(authApi + '/users/token', {
    headers: {Authorization: `Bearer ${token}`},
  });
  const postUser = async (inputs) => fetchData(authApi + '/users', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(inputs),
  });
const useUser = () => ({getUserByToken, postUser});

export {useMedia, useAuthentication, useUser};
