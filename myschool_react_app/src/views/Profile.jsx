import {useEffect, useState} from 'react';
import {useUser} from '../hooks/apiHooks';

const Profile = () => {
  const {getUserByToken} = useUser();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    const token = localStorage.getItem('token');
    if (token) {
      getUserByToken(token).then((result) => {
        if (active) setUser(result.user ?? result);
      }).catch((err) => {
        if (active) setError(err.message);
      });
    }
    return () => { active = false; };
  }, [getUserByToken]);
  return (
    <div>
      <h1>Profile</h1>
      {error && <p role="alert">{error}</p>}
      {user ? <><p>Username: {user.username}</p><p>Email: {user.email}</p></> :
        <p>Log in to view your profile.</p>}
    </div>
  );
};

export default Profile;
