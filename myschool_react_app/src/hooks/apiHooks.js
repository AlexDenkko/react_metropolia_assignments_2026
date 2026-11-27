import {useEffect, useState} from 'react';
import fetchData from '../utils/fetchData';

const mediaApi = import.meta.env.VITE_MEDIA_API;
const authApi = import.meta.env.VITE_AUTH_API;

const useMedia = (load = true) => {
  const [mediaArray, setMediaArray] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!load) return;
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
  }, [load]);

  const postMedia = async (file, inputs, token) => {
    const body = {
      filename: file.filename,
      filesize: file.filesize,
      media_type: file.media_type,
      title: inputs.title,
      description: inputs.description,
    };
    return fetchData(mediaApi + '/media', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Authorization: `Bearer ${token}`},
      body: JSON.stringify(body),
    });
  };

  return {mediaArray, error, postMedia};
};

const postLogin = async (inputs) => fetchData(authApi + '/auth/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(inputs),
  });
const useAuthentication = () => ({postLogin});

const getUserByToken = async (token) => fetchData(authApi + '/users/token', {
    headers: {Authorization: `Bearer ${token}`},
  });
  const postUser = async (inputs) => fetchData(authApi + '/users', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(inputs),
  });
const useUser = () => ({getUserByToken, postUser});

const useFile = () => {
  const postFile = async (file, token) => {
    const data = new FormData();
    data.append('file', file);
    const result = await fetchData(import.meta.env.VITE_UPLOAD_SERVER + '/upload', {
      method: 'POST',
      headers: {Authorization: `Bearer ${token}`},
      body: data,
    });
    const uploaded = result.data ?? result.file ?? result;
    if (!uploaded.filename) throw new Error('Upload response has no filename');
    return {
      filename: uploaded.filename,
      filesize: uploaded.filesize ?? uploaded.size ?? file.size,
      media_type: uploaded.media_type ?? uploaded.mimetype ?? file.type,
    };
  };
  return {postFile};
};

export {useMedia, useAuthentication, useUser, useFile};
