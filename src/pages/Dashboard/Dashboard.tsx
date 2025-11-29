import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./Dashboard.css";
const Dashboard = () => {
  const user_name = localStorage.getItem("user_name");
  const image = localStorage.getItem("image");
  return (
    <div>
      {/* Sidebar */}
      <Sidebar user_name={user_name} image={image} />
      {/* Main Content */}
        <Outlet />
    </div>
  );
};

export default Dashboard;
