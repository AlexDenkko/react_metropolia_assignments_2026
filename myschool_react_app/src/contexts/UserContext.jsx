import {createContext, useCallback, useState} from 'react';
import {useNavigate} from 'react-router';
import {useAuthentication, useUser} from '../hooks/apiHooks';

const UserContext = createContext(null);

const UserProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const {postLogin} = useAuthentication();
  const {getUserByToken} = useUser();
  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
    const result = await postLogin(credentials);
    if (!result.token) throw new Error('Login response has no token');
    const userResult = result.user ?? await getUserByToken(result.token);
    localStorage.setItem('token', result.token);
    setUser(userResult.user ?? userResult);
    navigate('/');
  };

  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login', {replace: true});
  }, [navigate]);

  const handleAutoLogin = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const result = await getUserByToken(token);
        // Ignore a response if the token changed during the request.
        if (localStorage.getItem('token') === token) setUser(result.user ?? result);
      }
    } catch (err) {
      console.error('Auto login failed:', err.message);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [getUserByToken]);

  return (
    <UserContext.Provider value={{user, loading, handleLogin, handleLogout, handleAutoLogin}}>
      {children}
    </UserContext.Provider>
  );
};

// The course keeps the context and its provider in the same file.
// eslint-disable-next-line react-refresh/only-export-components
export {UserContext, UserProvider};
