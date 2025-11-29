import { useEffect, useState } from "react";
import AuthForm from "../../components/Auth/AuthForm";
import type { AddItem, Input, Item } from "../../interfaces";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditItem = () => {
  const navigate = useNavigate();
  const params = useParams();
  const [item, setItem] = useState<Item>();
  const [newItem, setNewItem] = useState<AddItem>();
  useEffect(() => {
    axios
      .get(`https://dashboard-i552.onrender.com/api/items/${params.id}`, {
        headers: {
          'Accept': "application/json",
          'Authorization': `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        console.log(res);
        setItem(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

   const inputs: Array<Input> = [
    {
      name: "name",
      type: "text",
      label: "Name",
      value: item?.name,
      placeholder: "Enter the product name",
      col: 6,
    },
    {
      name: "price",
      type: "text",
      label: "Price",
      value: item?.price,
      placeholder: "Enter the product price",
      col: 6,
    },
    {
      name: "image",
      type: "file",
      label: "Image",
      value: item?.image_url,
      col: 6,
    },
  ];
  useEffect(() => {
    axios.post(
      `https://dashboard-i552.onrender.com/api/items/${params.id}`,
      { ...newItem, _method: "PUT" },
      {
        headers: {
          'Accept': "application/json",
          'Authorization': `Bearer ${localStorage.getItem("token")}`,
          'Content-Type': 'multipart/form-data',
        },
      }
    )
      .then((res) => {
        console.log(res);
         navigate('/dashboard');
      })
      .catch((err) => console.log(err));
  }, [newItem]);
  const dataHandle = (item: AddItem) => {
    if (item.name) setNewItem(item);
    else
      setNewItem({
        name: item?.name || "",
        price: item?.price || "",
        image: item?.image || null,
      });
  };
  return (
    <div>
      <AuthForm
        title="Edit Item"
        description=""
        inputs={inputs}
        dataHandle={dataHandle}
        submit="Save"
        tolink=""
        link=""
      />
    </div>
  );
};

export default EditItem;
