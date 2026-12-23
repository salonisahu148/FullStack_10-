import { useState } from "react";

const Login = () => {
  const [username, setusername] = useState();
  const [password, setpassword] = useState();
  const handlesubmit = (e) => {
    e.preventDefault();
    const Logindatapacket = {
      username: username,
      password: password,
    };
    console.log("login successfull", Logindatapacket);
  };
  return (
    <>
     <div id="main">
      <div class="login-container">
        <h2>Login</h2>

        <form id="form">
          <div class="input-box">
            <i class="fa-regular fa-envelop"></i>
            <input
              type="text"
              name="username"
              value={username}
              placeholder="Enter your name"
              onChange={(e) => setusername(e.target.value)}
            />
          </div>

          <div class="input-box">
            <input type="password" name="password" value={password} onChange={(e) => setpassword(e.target.value)} placeholder="confirm a password" />
          </div>

          <div id="extra">
            <div>
              <input
                type="checkbox"
                name="rememberme"
                id="rememberme"
                value="rememberme"
              />
              <label for="rememberme">Remember me</label>
            </div>

            <div class="forgot">
              <a href="">Forgot Password?</a>
            </div>
          </div>

          <button type="submit" class="login-btn">Login Now</button>
        </form>

        <div class="signup">
          <div>Don't have an account?</div>
          <div><a href="#">Sign Up</a></div>
        </div>
      </div>
      
      </div>
   
    </>
  );
};

export default Login;
