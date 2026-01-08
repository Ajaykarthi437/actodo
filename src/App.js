
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";

function App() {
  const [users, setusers] = useState([
    { username: "john", password: "123" },
  ]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Login users={users} setusers={setusers} />}
        />
        <Route
          path="/signup"
          element={<Signup users={users} setusers={setusers} />}
        />
        <Route path="/landing" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
