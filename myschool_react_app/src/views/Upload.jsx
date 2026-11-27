import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router';
import useForm from '../hooks/formHooks';
import {useFile, useMedia} from '../hooks/apiHooks';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const {postFile} = useFile();
  const {postMedia} = useMedia(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    // The preview URL belongs to this file and is revoked on cleanup.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const doUpload = async (inputs) => {
    if (!file || inputs.title.trim().length < 4 || busy) return;
    setError('');
    setBusy(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Please log in first');
      const uploaded = await postFile(file, token);
      await postMedia(uploaded, {...inputs, title: inputs.title.trim()}, token);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  const {inputs, handleInputChange, handleSubmit} = useForm(doUpload, {
    title: '', description: '',
  });
  const handleFileChange = (event) => {
    const chosen = event.target.files?.[0] ?? null;
    setError('');
    if (chosen && !/^(image|video)\//.test(chosen.type)) {
      setError('Choose an image or video file.');
      setFile(null);
      event.target.value = '';
      return;
    }
    setFile(chosen);
  };

  return (
    <>
      <h1>Upload</h1>
      <form onSubmit={handleSubmit}>
        <div><label htmlFor="title">Title</label>
          <input id="title" name="title" type="text" value={inputs.title}
            onChange={handleInputChange} minLength={4} required /></div>
        <div><label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows={5} value={inputs.description}
            onChange={handleInputChange} /></div>
        <div><label htmlFor="file">File</label>
          <input id="file" name="file" type="file" accept="image/*,video/*"
            onChange={handleFileChange} required /></div>
        {file && preview ? (file.type.startsWith('video/') ?
          <video src={preview} width="200" controls /> :
          <img src={preview} alt="Preview" width="200" />) : <p>Choose an image or video.</p>}
        <div><button type="submit" disabled={busy || !file || inputs.title.trim().length < 4}>
          {busy ? 'Uploading...' : 'Upload'}
        </button></div>
      </form>
      {error && <p role="alert">{error}</p>}
    </>
  );
};

export default Upload;
