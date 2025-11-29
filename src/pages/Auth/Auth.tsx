import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
const Auth = () => {
const navigate = useNavigate();
useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    navigate("/dashboard");
  }
},[])
  return (
    <div>
        <Outlet />
    </div>
  );
};

export default Auth;
