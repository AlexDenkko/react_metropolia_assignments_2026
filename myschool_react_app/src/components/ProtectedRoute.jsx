import {Navigate} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

const ProtectedRoute = ({children}) => {
  const {user, loading} = useUserContext();
  if (loading) return <p>Checking login...</p>;
  if (!user) return <Navigate to="/" replace />;
  return children;
};

export default ProtectedRoute;
