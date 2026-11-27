import {useState} from 'react';
import useForm from '../hooks/formHooks';
import {useUser} from '../hooks/apiHooks';

const RegisterForm = () => {
  const {postUser} = useUser();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const doRegister = async (inputs) => {
    setMessage('');
    setBusy(true);
    try {
      const result = await postUser(inputs);
      console.log('Registration result:', result.message ?? 'User created');
      setMessage('Registration successful. You can now log in.');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  };
  const {inputs, handleInputChange, handleSubmit} = useForm(doRegister, {
    username: '', password: '', email: '',
  });

  return (
    <>
      <h1 className="mb-5 text-2xl font-bold">Register</h1>
      <form className="max-w-lg space-y-4 rounded-xl border border-slate-200 p-5 shadow-sm [&_label]:mb-1 [&_label]:block [&_label]:font-medium [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-slate-300 [&_input]:p-2 [&_textarea]:w-full [&_textarea]:rounded-md [&_textarea]:border [&_textarea]:border-slate-300 [&_textarea]:p-2" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="registeruser">Username</label>
          <input id="registeruser" name="username" type="text" autoComplete="username"
            value={inputs.username} onChange={handleInputChange} required />
        </div>
        <div>
          <label htmlFor="registeremail">Email</label>
          <input id="registeremail" name="email" type="email" autoComplete="email"
            value={inputs.email} onChange={handleInputChange} required />
        </div>
        <div>
          <label htmlFor="registerpassword">Password</label>
          <input id="registerpassword" name="password" type="password" autoComplete="new-password"
            value={inputs.password} onChange={handleInputChange} required />
        </div>
        <button className="rounded-md bg-slate-800 px-4 py-2 text-white hover:bg-slate-600 disabled:opacity-50" type="submit" disabled={busy}>Register</button>
      </form>
      {message && <p className="mt-3 text-slate-700" role="status">{message}</p>}
    </>
  );
};

export default RegisterForm;
