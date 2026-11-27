import {useState} from 'react';
import MediaRow from '../components/MediaRow';
import {useMedia} from '../hooks/apiHooks';

const Home = () => {
  const [revision, setRevision] = useState(0);
  const {mediaArray, error} = useMedia(true, revision);
  const refresh = () => setRevision((value) => value + 1);
  return (
    <>
      <h2 className="mb-5 text-2xl font-bold">My Media</h2>
      {error && <p className="mb-4 text-red-700" role="alert">{error}</p>}
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-100">
            <tr className="*:whitespace-nowrap *:p-3">
              {['Thumbnail', 'Title', 'Description', 'Created at', 'Filesize', 'Media type', 'Owner', 'Action'].map((heading) => <th key={heading} scope="col">{heading}</th>)}
            </tr>
          </thead>
          <tbody>
            {mediaArray.map((item) => <MediaRow key={item.media_id} item={item} onChanged={refresh} />)}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Home;
