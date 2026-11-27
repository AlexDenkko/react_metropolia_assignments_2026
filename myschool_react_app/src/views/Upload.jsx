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
      <h1 className="mb-5 text-2xl font-bold">Upload</h1>
      <form className="max-w-lg space-y-4 rounded-xl border border-slate-200 p-5 shadow-sm [&_label]:mb-1 [&_label]:block [&_label]:font-medium [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-slate-300 [&_input]:p-2 [&_textarea]:w-full [&_textarea]:rounded-md [&_textarea]:border [&_textarea]:border-slate-300 [&_textarea]:p-2" onSubmit={handleSubmit}>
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
        <div><button className="rounded-md bg-slate-800 px-4 py-2 text-white hover:bg-slate-600 disabled:opacity-50" type="submit" disabled={busy || !file || inputs.title.trim().length < 4}>
          {busy ? 'Uploading...' : 'Upload'}
        </button></div>
      </form>
      {error && <p className="mt-3 text-red-700" role="alert">{error}</p>}
    </>
  );
};

export default Upload;
