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
      <div id="main" className="h-[90vh] flex justify-center items-center">
        <div
          class="login-container"
          className="w-md h-max p-4 rounded border shadow"
        >
          <h2 className="text-center text-2xl font-bold uppercase">Login</h2>

          <form id="form" onSubmit={handlesubmit} className="grid gap--3 mt-10">
            <input
                type="text"
                name="username"
                value={username}
                placeholder="Enter your name"
                className="border border-gray-300 p-2 rounded"
                onChange={(e) => setusername(e.target.value)}
                />
             <input
                type="password"
                className="border border-gray-300 p-2 rounded"
                name="password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                placeholder="confirm a password"
              />    


             <button
              type="submit"
              className="w-min border rounded py-2 px-5 bg-blue-600 hover:bg-blue-800 text-white"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
