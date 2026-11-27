import {useLocation, useNavigate} from 'react-router';
import SingleView from '../components/SingleView';

const Single = () => {
  const {state: item} = useLocation();
  const navigate = useNavigate();
  if (!item) return <div><h2 className="mb-4 text-xl font-bold">No media selected</h2><button className="rounded-md bg-slate-800 px-4 py-2 text-white" onClick={() => navigate('/')}>Go Home</button></div>;
  return <SingleView item={item} setSelectedItem={() => navigate('/')} />;
};
export default Single;
