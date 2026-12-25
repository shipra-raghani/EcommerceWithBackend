import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import instance from "../axios";
import { useAuth } from "../contexts/AuthProvider";
function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  console.log("Login location:", location);
  console.log("Login state:", location.pathname);
  const { checkAuth } = useAuth();
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const [loginSuccess, setLoginSuccess] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const response = await instance.post("/auth/login", data);
    console.log(response);
    setLoginSuccess(true);
    const loggedInUser = await checkAuth();
console.log(loggedInUser)
    if (loggedInUser.role === "seller") {
      navigate("/adminPanel");
    } else if (location.search) {
      navigate(location.search.split("?next=")[1]);
    } else {
      navigate("/");
    }
    console.log(location.search);
  }

  return (
    <>
      {loginSuccess && (
        <div>
          <div className="loginOrRegisterSuccessful">
            <div className="box">
              <p>✓Login Successfull</p>
            </div>
          </div>
        </div>
      )}
      <div className="login">
        <h1>Login form</h1>
        <div className="loginSection">
          <form action="" onSubmit={handleSubmit} className="loginForm">
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter Your Email"
              value={data.email}
              onChange={handleChange}
            />

            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter Password"
              value={data.password}
              onChange={handleChange}
            />
            <button type="submit">Submit</button>
          </form>
          <div className="registerOrLogin">
            <p>
              Don't have any Account?
              <a href="/register">Register</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
