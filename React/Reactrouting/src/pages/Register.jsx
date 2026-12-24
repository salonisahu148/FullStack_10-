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
      <div id="main"  className="h-[90vh] flex justify-center  items-center">
      
        <div class="registration-container" className="w-md h-max p-4 rounded border shadow">
          <h1 className="text-center text-2xl font-bold uppercase">Registration</h1>
          <form onSubmit={handlesubmit}  className="grid gap-3 mt-10">
            <div class="input-box">
              <input
                type="text"
                name="username"
                value={username}
                placeholder="Enter your name"
                className="border border-gray-300 p-2 rounded "
                onChange={(e) => setusername(e.target.value)}
              />
            </div>
            <div class="input-box">
              <input
                type="email"
                name="email"
                value={email}
                placeholder="enter your email"
                className="border border-gray-300 p-2 rounded "
                onChange={(e) => setemail(e.target.value)}
              />
            </div>
            <div class="input-box">
              <input
                type="password"
                name="createpassword"
                value={createpassword}
                placeholder="create password"
                className="border border-gray-300 p-2 rounded "
                onChange={(e) => setcreatepassword(e.target.value)}
              />
            </div>
            <div class="input-box">
              <input
                type="password"
                name="confirmpassword"
                value={confirmpassword}
                placeholder="confirm password"
                className="border border-gray-300 p-2 rounded "
                onChange={(e) => setconfirmpassword(e.target.value)}
              />
            </div>

            <button type="submit" class="login-btn"  className="w-min border rounded py-2 px-5 bg-blue-600 hover:bg-blue-800 text-white">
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
