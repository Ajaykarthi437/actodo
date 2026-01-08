import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Signup(props) {
  const { users, setusers } = props;

  const [eusername, setEusername] = useState("");
  const [epassword, setEpassword] = useState("");

  const navigate = useNavigate(); // ✅ now works

  function handleUInput(e) {
    setEusername(e.target.value);
  }

  function handlePInput(e) {
    setEpassword(e.target.value);
  }

  function addUser() {
    setusers([...users, { username: eusername, password: epassword }]);
    navigate("/"); // redirect to login
  }

  return (
    <div className="bg-black p-10 min-h-screen">
      <div className="bg-white p-10 border rounded-md w-fit">
        <h1 className="text-2xl font-medium">Hey, hi</h1>
        <p className="mb-4">
          I help you manage your activities after you login :)
        </p>

        <div className="flex flex-col gap-3">
          <input
            onChange={handleUInput}
            type="text"
            placeholder="Username"
            className="w-52 border rounded-md p-2"
          />

          <input
            onChange={handlePInput}
            type="password"
            placeholder="Password"
            className="w-52 border rounded-md p-2"
          />

          <button
            onClick={addUser}
            className="w-52 bg-yellow-500 text-white py-2 rounded-md hover:bg-yellow-600 transition"
          >
            Sign Up
          </button>

          <p>
            Already have an account?{" "}
            <Link to="/" className="underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;