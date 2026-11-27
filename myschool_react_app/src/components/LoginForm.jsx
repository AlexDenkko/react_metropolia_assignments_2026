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
      <h1 className="mb-5 text-2xl font-bold">Login</h1>
      <form className="max-w-lg space-y-4 rounded-xl border border-slate-200 p-5 shadow-sm [&_label]:mb-1 [&_label]:block [&_label]:font-medium [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-slate-300 [&_input]:p-2 [&_textarea]:w-full [&_textarea]:rounded-md [&_textarea]:border [&_textarea]:border-slate-300 [&_textarea]:p-2" onSubmit={handleSubmit}>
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
        <button className="rounded-md bg-slate-800 px-4 py-2 text-white hover:bg-slate-600 disabled:opacity-50" type="submit" disabled={busy}>Login</button>
      </form>
      {error && <p className="mt-3 text-red-700" role="alert">{error}</p>}
    </>
  );
};

export default LoginForm;
