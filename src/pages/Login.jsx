import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login(props) {
  const { users } = props;

 
  const navigate = useNavigate()
  const [eusername, setEusername] = useState("");
  const [epassword, setEpassword] = useState("");
  const [ruser, setRuser] = useState(true);

  function checkUser() {
    const userFound = users.find(
      (u) => u.username === eusername && u.password === epassword
    );

    if (userFound) {
      console.log("Login Successful");
      setRuser(true);
      navigate("/landing",{state:{user:eusername}})
    } else {
      setRuser(false);
    }
  }

  return (
    <div className="bg-black p-10">
      <div className="bg-white p-10 border rounded-md w-100">
        <h1 className="text-2xl font-medium">Hey, hi</h1>

        {ruser ? (
          <p>I help you manage your activities after you login :)</p>
        ) : (
          <p className="text-red-500">Invalid credentials</p>
        )}

        <div className="flex flex-col gap-3 mt-3">
          <input
            onChange={(e) => setEusername(e.target.value)}
            type="text"
            placeholder="Username"
            className="w-52 border rounded-md p-2"
          />

          <input
            onChange={(e) => setEpassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-52 border rounded-md p-2"
          />

          <button
            onClick={checkUser}
            className="w-52 bg-violet-700 text-white py-2 rounded-md"
          >
            Login
          </button>

          <p>
            Don’t have an account?{" "}
            <Link to="/signup" className="underline">
              Signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;