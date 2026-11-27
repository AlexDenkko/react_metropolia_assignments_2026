import {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import {useLike} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/contextHooks';

const Likes = ({mediaId}) => {
  const {user, loading} = useUserContext();
  const {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser} = useLike();
  const [likeCount, setLikeCount] = useState(null);
  const [userLike, setUserLike] = useState(null);
  const [readyFor, setReadyFor] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const token = user ? localStorage.getItem('token') : null;
  const identity = `${mediaId}:${token ?? ''}`;

  useEffect(() => {
    let active = true;
    const loadLikes = async () => {
      try {
        const count = await getLikeCountByMediaId(mediaId);
        if (active) setLikeCount(count);
        const like = token ? await getLikeByUser(mediaId, token) : null;
        if (active) { setUserLike(like); setReadyFor(identity); setError(''); }
      } catch (err) { if (active) { setError(err.message); setReadyFor(null); } }
    };
    loadLikes();
    return () => { active = false; };
  }, [mediaId, token, identity, getLikeCountByMediaId, getLikeByUser]);

  const handleLike = async () => {
    if (!token || busy || readyFor !== identity) return;
    setBusy(true);
    setError('');
    try {
      if (userLike) await deleteLike(userLike.like_id, token);
      else await postLike(mediaId, token);
      const [count, like] = await Promise.all([getLikeCountByMediaId(mediaId), getLikeByUser(mediaId, token)]);
      setLikeCount(count);
      setUserLike(like);
    } catch (err) { setError(err.message); setReadyFor(null); }
    finally { setBusy(false); }
  };
  const liked = readyFor === identity && Boolean(userLike);
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
      <button type="button" aria-pressed={liked} disabled={!user || loading || busy || readyFor !== identity}
        className={`rounded-md border px-4 py-2 font-medium disabled:cursor-not-allowed disabled:opacity-50 ${liked ? 'border-rose-300 bg-rose-100 text-rose-800' : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'}`}
        onClick={handleLike}>{liked ? '♥ Unlike' : '♡ Like'}</button>
      <span aria-live="polite">{likeCount ?? '—'} likes</span>
      {!user && !loading && <span className="text-sm text-slate-500">Log in to like.</span>}
      {error && <p className="w-full text-sm text-red-700" role="alert">{error}</p>}
    </div>
  );
};
Likes.propTypes = {mediaId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired};
export default Likes;
