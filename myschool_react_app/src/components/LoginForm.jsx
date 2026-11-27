import {useState} from 'react';
import useForm from '../hooks/formHooks';
import {useUserContext} from '../hooks/contextHooks';

const LoginForm = () => {
  const {handleLogin} = useUserContext();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const doLogin = async (inputs) => {
    setError('');
    setBusy(true);
    try {
      await handleLogin(inputs);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  const {inputs, handleInputChange, handleSubmit} = useForm(doLogin, {
    username: '', password: '',
  });

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="loginuser">Username</label>
          <input id="loginuser" name="username" type="text" autoComplete="username"
            value={inputs.username} onChange={handleInputChange} required />
        </div>
        <div>
          <label htmlFor="loginpassword">Password</label>
          <input id="loginpassword" name="password" type="password" autoComplete="current-password"
            value={inputs.password} onChange={handleInputChange} required />
        </div>
        <button type="submit" disabled={busy}>Login</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </>
  );
};

export default LoginForm;
