import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import type { Input, RegisterInterface } from '../../interfaces';
import AuthForm from '../../components/Auth/AuthForm';

const Register = () => {

  const navigate = useNavigate();

  const inputs: Array<Input> = [
    {
      name: 'first_name',
      type: 'text',
      label: 'Name',
      placeholder: 'First Name',
      col: 6,
    },
    {
      name: 'last_name',
      type: 'text',
      label: '',
      placeholder: 'Last Name',
      col: 6,
    },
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
      placeholder: 'Enter password',
      col: 6,
    },
    {
      name: 'password_confirmation',
      type: 'password',
      label: '',
      placeholder: 'Re-enter password',
      col: 6,
    },
    {
      name: 'profile_image',
      type: 'file',
      label: 'Profile Image',
      col: 12,
    },
  ];
  const [data, setData] = useState<RegisterInterface>({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    password_confirmation: '',
    profile_image: null ,
  });

  const dataHandle = (data: RegisterInterface) => {
    setData(data);
  };

  useEffect(() => {
    if (data.email !== '') {
       const user_name = `${data.first_name}_${data.last_name}`;
      axios
        .post('https://dashboard-i552.onrender.com/api/register', {...data,user_name}, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        })
        .then((res) => {
          localStorage.setItem('token', res.data.data.token);
           localStorage.setItem("user_name", res.data.data.user.user_name);
          localStorage.setItem("image",res.data.data.user.profile_image_url);
          navigate('/dashboard');
        })
        .catch((err) => console.log(err));
    }
  }, [data]);

  return (
    <AuthForm
      title="SIGN UP"
      description="Fill in the following fields to create an account."
      inputs={inputs}
      dataHandle={dataHandle}
      submit="SIGN UP"
      tolink="/"
      link="Do you have an account?"
    />
  );
};

export default Register;
