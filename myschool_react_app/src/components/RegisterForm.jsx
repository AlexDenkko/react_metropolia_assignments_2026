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
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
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
        <button type="submit" disabled={busy}>Register</button>
      </form>
      {message && <p role="status">{message}</p>}
    </>
  );
};

export default RegisterForm;
