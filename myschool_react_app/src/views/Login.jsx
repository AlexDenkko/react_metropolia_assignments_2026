import {useState} from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

const Login = () => {
  const [register, setRegister] = useState(false);
  return (
    <>
      {register ? <RegisterForm /> : <LoginForm />}
      <button className="mt-4 rounded-md border border-slate-300 px-4 py-2 hover:bg-slate-100" type="button" onClick={() => setRegister((value) => !value)}>
        {register ? 'Go to login' : 'Create account'}
      </button>
    </>
  );
};

export default Login;
