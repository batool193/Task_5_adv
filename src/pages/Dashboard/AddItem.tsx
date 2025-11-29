import { useEffect, useState } from "react";
import type { AddItem, Input } from "../../interfaces";
import axios from "axios";
import AuthForm from "../../components/Auth/AuthForm";
import { useNavigate } from "react-router-dom";
import { Button, Image } from "react-bootstrap";

const AddItem = () => {
 
  const navigate = useNavigate();

  const inputs: Array<Input> = [
    {
      name: 'name',
      type: 'text',
      label: 'Name',
      placeholder: 'Enter the product name',
      col: 6,
    },
    {
      name: 'price',
      type: 'text',
      label: 'Price',
      placeholder: 'Enter the product price',
      col: 6,
    },
      {
      name: 'image',
      type: 'file',
      label: 'Image',
      col: 6,
    },
  ];

  const [data, setData] = useState<AddItem>({
    name: '',
    price: '',
    image: null,
  });

  const dataHandle = (data: AddItem) => {
    setData(data);
  };

  useEffect(() => {
    if (data.name !== '') {
      axios
        .post('https://dashboard-i552.onrender.com/api/items', data, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
        })
        .then((res) => {
          console.log(res);
          navigate('/dashboard');
        })
        .catch((err) => console.log(err));
    }
  }, [data]);

  return (
    <>
    <Button onClick={() => navigate('/dashboard')}><Image src="/back.svg" roundedCircle/></Button>
    <AuthForm
      title="Add New Item"
      description=""
      inputs={inputs}
      dataHandle={dataHandle}
      submit="Save"
      tolink=""
      link=""
    />
    </>
  );
};

export default AddItem;
