import {useEffect, useState} from 'react';
import fetchData from '../utils/fetchData';

const mediaApi = import.meta.env.VITE_MEDIA_API;
const authApi = import.meta.env.VITE_AUTH_API;

const useMedia = (load = true, revision = 0) => {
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
        if (active) { setMediaArray(items); setError(''); }
      } catch (err) {
        if (active) setError(err.message);
      }
    };
    getMedia();
    return () => { active = false; };
  }, [load, revision]);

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

  return {mediaArray, error, postMedia, deleteMedia, modifyMedia};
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

// Media API routes. Check the course API documentation if a route differs.
const tokenHeaders = (token) => {
  if (!token) throw new Error('Please log in first');
  return {Authorization: `Bearer ${token}`};
};
const deleteMedia = (id, token) => fetchData(`${mediaApi}/media/${id}`, {
  method: 'DELETE', headers: tokenHeaders(token),
});
const modifyMedia = (id, inputs, token) => fetchData(`${mediaApi}/media/${id}`, {
  method: 'PUT', headers: {...tokenHeaders(token), 'Content-Type': 'application/json'},
  body: JSON.stringify(inputs),
});

// Configurable paths because the course API documentation was unavailable.
const countPath = import.meta.env.VITE_LIKE_COUNT_PATH || '/likes/count/:id';
const userPath = import.meta.env.VITE_USER_LIKE_PATH || '/likes/bymedia/user/:id';
const likeUrl = (path, id) => mediaApi + path.replace(':id', encodeURIComponent(id));
const getLikeCountByMediaId = async (id) => {
  const result = await fetchData(likeUrl(countPath, id));
  const count = typeof result === 'number' ? result : result?.count ?? result?.like_count ?? result?.likes;
  if (count == null || !Number.isFinite(Number(count))) throw new Error('Unknown like count response');
  return Number(count);
};
const getLikeByUser = async (id, token) => {
  try {
    const result = await fetchData(likeUrl(userPath, id), {headers: tokenHeaders(token)});
    const like = Array.isArray(result) ? result[0] : result?.like ?? result;
    return like?.like_id != null ? like : null;
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
};
const postLike = (id, token) => fetchData(`${mediaApi}/likes`, {
  method: 'POST', headers: {...tokenHeaders(token), 'Content-Type': 'application/json'},
  body: JSON.stringify({media_id: id}),
});
const deleteLike = (id, token) => fetchData(`${mediaApi}/likes/${id}`, {
  method: 'DELETE', headers: tokenHeaders(token),
});
const useLike = () => ({postLike, deleteLike, getLikeCountByMediaId, getLikeByUser});

export {useMedia, useAuthentication, useUser, useFile, useLike};
