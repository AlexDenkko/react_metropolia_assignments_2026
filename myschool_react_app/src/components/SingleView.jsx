import PropTypes from 'prop-types';
import Likes from './Likes';

const SingleView = ({item, setSelectedItem}) => {
  if (!item) return null;
  return (
    <section className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <button className="mb-5 rounded-md bg-slate-800 px-4 py-2 text-white hover:bg-slate-600" onClick={() => setSelectedItem(null)}>Back to Home</button>
      <h2 className="mb-3 text-2xl font-bold">{item.title}</h2>
      <p className="mb-3 whitespace-pre-wrap">{item.description}</p>
      <p className="mb-5 text-sm text-slate-500">Owner: {item.username}</p>
      {item.media_type?.startsWith('image/') && <img className="max-h-[60vh] w-full rounded-md object-contain" src={item.filename} alt={item.title} />}
      {item.media_type?.startsWith('video/') && <video className="max-h-[60vh] w-full rounded-md" src={item.filename} controls />}
      <Likes key={item.media_id} mediaId={item.media_id} />
    </section>
  );
};
SingleView.propTypes = {item: PropTypes.object.isRequired, setSelectedItem: PropTypes.func.isRequired};
export default SingleView;
