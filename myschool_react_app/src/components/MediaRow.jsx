import {useState} from 'react';
import {Link} from 'react-router';
import PropTypes from 'prop-types';
import {useUserContext} from '../hooks/contextHooks';
import {useMedia} from '../hooks/apiHooks';

const buttonClass = 'inline-flex items-center rounded-md bg-slate-800 px-3 py-2 text-sm font-medium text-white hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50';
const fieldClass = 'w-full rounded-md border border-slate-300 px-3 py-2';

const MediaRow = ({item, onChanged}) => {
  const {user} = useUserContext();
  const {deleteMedia, modifyMedia} = useMedia(false);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const isAdmin = user?.level_name === 'Admin' || user?.role === 'admin' || user?.user_level === 'Admin';
  const canManage = Boolean(user && (isAdmin || (user.user_id != null && item.user_id != null && String(user.user_id) === String(item.user_id))));

  const handleDelete = async () => {
    if (!canManage || busy || !window.confirm(`Delete ${item.title}?`)) return;
    console.log('delete', item);
    setBusy(true);
    setError('');
    try {
      await deleteMedia(item.media_id, localStorage.getItem('token'));
      onChanged();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };
  const handleModify = async (event) => {
    event.preventDefault();
    if (!canManage || busy || title.trim().length < 4) return;
    setBusy(true);
    setError('');
    try {
      await modifyMedia(item.media_id, {title: title.trim(), description}, localStorage.getItem('token'));
      setEditing(false);
      onChanged();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };

  return (
    <tr className="border-t border-slate-200 align-top *:p-3 hover:bg-slate-50">
      <td><img className="w-24 max-w-none rounded-md" src={item.thumbnail} alt={item.title} /></td>
      <td className="font-medium">{item.title}</td>
      <td>{item.description}</td>
      <td>{item.created_at}</td>
      <td>{item.filesize}</td>
      <td>{item.media_type}</td>
      <td>{item.username}</td>
      <td>
        <div className="flex flex-wrap gap-2">
          <Link className={buttonClass} to="/single" state={item}>Show</Link>
          {canManage && <>
            <button className={buttonClass} type="button" disabled={busy} onClick={() => {console.log('modify', item); setTitle(item.title); setDescription(item.description ?? ''); setError(''); setEditing(true);}}>Modify</button>
            <button className={buttonClass} type="button" disabled={busy} onClick={handleDelete}>Delete</button>
          </>}
        </div>
        {canManage && editing && <form className="mt-3 min-w-52 space-y-2" onSubmit={handleModify}>
          <label className="block text-sm font-medium">Title<input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} minLength={4} required /></label>
          <label className="block text-sm font-medium">Description<textarea className={fieldClass} value={description} onChange={(event) => setDescription(event.target.value)} /></label>
          <div className="flex gap-2"><button className={buttonClass} disabled={busy} type="submit">Save</button><button className={buttonClass} disabled={busy} type="button" onClick={() => setEditing(false)}>Cancel</button></div>
        </form>}
        {error && <p className="mt-2 text-red-700" role="alert">{error}</p>}
      </td>
    </tr>
  );
};
MediaRow.propTypes = {item: PropTypes.object.isRequired, onChanged: PropTypes.func.isRequired};
export default MediaRow;
