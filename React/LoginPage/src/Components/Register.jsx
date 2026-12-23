import { useState } from "react";
const Register = () => {
  const [username, setusername] = useState();
  const [email, setemail] = useState();
  const [createpassword, setcreatepassword] = useState();
  const [confirmpassword, setconfirmpassword] = useState();
  const handlesubmit = (e) => {
    e.preventDefault();
    const Logindatapacket = {
      username: username,
      email: email,
      createpassword: createpassword,
      confirmpassword: confirmpassword,
    };
    console.log("login successfull", Logindatapacket);
  };
  return (
    <>
      <div id="main">
        {" "}
        <div class="registration-container">
          <h1>Registration</h1>
          <form onSubmit={handlesubmit}>
            <div class="input-box">
              <input
                type="text"
                name="username"
                value={username}
                placeholder="Enter your name"
                onChange={(e) => setusername(e.target.value)}
              />
            </div>
            <div class="input-box">
              <input
                type="email"
                name="email"
                value={email}
                placeholder="enter your email"
                onChange={(e) => setemail(e.target.value)}
              />
            </div>
            <div class="input-box">
              <input
                type="password"
                name="createpassword"
                value={createpassword}
                placeholder="create password"
                onChange={(e) => setcreatepassword(e.target.value)}
              />
            </div>
            <div class="input-box">
              <input
                type="password"
                name="confirmpassword"
                value={confirmpassword}
                placeholder="confirm password"
                onChange={(e) => setconfirmpassword(e.target.value)}
              />
            </div>

            <button type="submit" class="login-btn">
              register now
            </button>
          </form>
          <div class="signup">
            <div>Already have an account?</div>
            <div>
              <a href="#">Login now</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Register;
