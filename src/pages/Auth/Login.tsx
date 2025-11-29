import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import type { Input, LoginInterface } from '../../interfaces';
import AuthForm from '../../components/Auth/AuthForm';

const Login = () => {

  const navigate = useNavigate();

  const inputs: Array<Input> = [
    {
      name: 'email',
      type: 'email',
      label: 'Email',
      placeholder: 'Enter your email',
      col: 12,
    },
    {
      name: 'password',
      type: 'password',
      label: 'Password',
      placeholder: 'Enter your password',
      col: 12,
    },
  ];

  const [data, setData] = useState<LoginInterface>({
    email: '',
    password: '',
  });

  const dataHandle = (data: LoginInterface) => {
    setData(data);
  };

  useEffect(() => {
    if (data.email !== '') {
      axios
        .post('https://dashboard-i552.onrender.com/api/login', data, {
          headers: {
            'Accept': 'application/json',
          },
        })
        .then((res) => {
          localStorage.setItem("token", res.data.token);
          localStorage.setItem("user_name", res.data.user.user_name);
          localStorage.setItem("image", res.data.user.profile_image_url);
          navigate('/dashboard');
        })
        .catch((err) => console.log(err));
    }
  }, [data]);

  return (
    <AuthForm
      title="SIGN IN"
      description="Enter your credentials to access your account."
      inputs={inputs}
      dataHandle={dataHandle}
      submit="SIGN IN"
      tolink="/register"
      link="Don't have an account?"
    />
  );
};

export default Login;
