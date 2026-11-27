import {useEffect} from 'react';
import {Link, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

const Layout = () => {
  const {user, loading, handleAutoLogin} = useUserContext();
  useEffect(() => { handleAutoLogin(); }, [handleAutoLogin]);
  return (
    <div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          {!loading && (user ? (
            <>
              <li><Link to="/profile">Profile ({user.username})</Link></li>
              <li><Link to="/upload">Upload</Link></li>
              <li><Link to="/logout">Logout</Link></li>
            </>
          ) : <li><Link to="/login">Login</Link></li>)}
        </ul>
      </nav>
      <main><Outlet /></main>
    </div>
  );
};

export default Layout;
