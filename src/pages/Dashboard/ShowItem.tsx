import axios from "axios";
import { useEffect, useState } from "react";
import { Button, Card, Image } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import type { Item } from "../../interfaces";

const ShowItem = () => {
  const navigate = useNavigate();
  const params = useParams();
  const fallbackImg = "/default_product.png";

  const [data, setData] = useState<Item>({
    id: 0,
    name: "",
    price: "",
    image_url: "",
    created_at: "",
    updated_at: "",
  });
  useEffect(() => {
    axios
      .get(`https://dashboard-i552.onrender.com/api/items/${params.id}`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        console.log(res);
        setData(res.data);
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <>
      <Button onClick={() => navigate("/dashboard")}>
        <Image src="/back.svg" roundedCircle />
      </Button>
      <Card>
        <Card.Body>
          <Card.Title>{data.name}</Card.Title>
          <Card.Img
            src={data.image_url || fallbackImg}
            onError={(e) => {
              e.currentTarget.src = fallbackImg;
            }}
          ></Card.Img>
          <Card.Text>
            <span>Price:</span> {data.price}$
          </Card.Text>
          <Card.Text>
            <span>Added At:</span> {data.created_at.slice(0, 10)}
          </Card.Text>
          <Card.Text>
            <span>Updated At:</span> {data.updated_at.slice(0, 10)}
          </Card.Text>
        </Card.Body>
      </Card>
    </>
  );
};

export default ShowItem;
