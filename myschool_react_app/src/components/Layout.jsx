import {useEffect} from 'react';
import {NavLink, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

const Nav = () => {
  const {user, loading} = useUserContext();
  const linkClass = ({isActive}) => `block rounded-md px-4 py-2 font-medium ${isActive ? 'bg-slate-700 text-white' : 'text-slate-100 hover:bg-slate-700'}`;
  return (
    <nav aria-label="Main navigation" className="mb-6 rounded-xl bg-slate-900 p-3">
      <ul className="flex list-none flex-wrap gap-2 *:shrink-0">
        <li><NavLink to="/" end className={linkClass}>Home</NavLink></li>
        {!loading && (user ? (
          <>
            <li><NavLink to="/profile" className={linkClass}>Profile ({user.username})</NavLink></li>
            <li><NavLink to="/upload" className={linkClass}>Upload</NavLink></li>
            <li><NavLink to="/logout" className={linkClass}>Logout</NavLink></li>
          </>
        ) : <li><NavLink to="/login" className={linkClass}>Login</NavLink></li>)}
      </ul>
    </nav>
  );
};

const Layout = () => {
  const {handleAutoLogin} = useUserContext();
  useEffect(() => { handleAutoLogin(); }, [handleAutoLogin]);
  return (
    <div className="mx-auto max-w-7xl">
      <Nav />
      <main><Outlet /></main>
    </div>
  );
};

export default Layout;
