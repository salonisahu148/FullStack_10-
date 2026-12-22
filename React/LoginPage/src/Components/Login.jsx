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
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          name="username"
          value={username}
          className="border rounded-b-md"
          placeholder="enter username"
          onChange={(e)=>setusername(e.target.value)}
        />
        <br />
        <br />
        <input
          type="password"
          name="password"
          value={password}
          className="border rounded-b-md"
          placeholder="enter password"
           onChange={(e)=>setpassword(e.target.value)}
        />
        <br />
        <br />
        <button
          type="submit"
          className="border rounded-b-sm py-2 px-5 bg-blue-400 hover:bg-blue-600 "
        >
          Login
        </button>
      </form>
    </>
  );
};

export default Login;
