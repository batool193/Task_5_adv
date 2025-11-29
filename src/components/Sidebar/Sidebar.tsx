import axios from "axios";
import { Button, Card, Image, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import type { SidebarProps } from "../../interfaces";

const Sidebar = ({user_name,image}:SidebarProps) => {
  const navigate = useNavigate();
const userImage = "/default_user.png";
  const signOut = () => {
    axios
      .post("https://dashboard-i552.onrender.com/api/logout", null, {
        headers: {
          'Accept': "application/json",
          'Authorization': `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        console.log(res);
        localStorage.removeItem("token");
        localStorage.removeItem("user_name");
        localStorage.removeItem("image");
        navigate("/");
      })
      .catch((err) => console.log(err));
  };
  return (
    <Card>
      <Card.Body>
        <Card.Title>focal</Card.Title>
        <Image src={image ? image : userImage} roundedCircle onError={(e) => {
                  e.currentTarget.src = userImage;
                }}/>
        <Card.Subtitle>{user_name}</Card.Subtitle>
        <ListGroup>
          <ListGroup.Item>Products</ListGroup.Item>
          <ListGroup.Item>Favorites</ListGroup.Item>
          <ListGroup.Item>Order list</ListGroup.Item>
        </ListGroup>
      </Card.Body>
      <Button onClick={signOut}>Logout</Button>
    </Card>
  );
};

export default Sidebar;
