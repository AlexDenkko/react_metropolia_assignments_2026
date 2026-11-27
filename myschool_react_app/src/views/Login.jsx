import {useState} from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

const Login = () => {
  const [register, setRegister] = useState(false);
  return (
    <>
      {register ? <RegisterForm /> : <LoginForm />}
      <button type="button" onClick={() => setRegister((value) => !value)}>
        {register ? 'Go to login' : 'Create account'}
      </button>
    </>
  );
};

export default Login;
