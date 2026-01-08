import Header from "../components/Header";
import Card from "../components/Card";
import TodoContainer from "../components/TodoContainer";
import { useLocation } from "react-router-dom";

function Landing() {
  const data = useLocation();

  // Use optional chaining to prevent errors if state is undefined
  const user = data.state?.user;

  // Handle missing user
  if (!user) {
    return (
      <div className="bg-black p-16 text-white">
        <p>No user found. Please <a href="/" className="underline">login</a> first.</p>
      </div>
    );
  }

  return (
    <div className="bg-black p-16">
      <div className="bg-white p-10 border rounded-md">
        <Header name={user} />

        <div className="flex justify-between gap-7 my-5 flex-wrap">
          <Card bgcolor={"#8272DA"} title={"23"} subtitle={"Chennai"} />
          <Card bgcolor={"#FD6663"} title={"December"} subtitle={"14:03:34"} />
          <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"} />
        </div>

        <TodoContainer />
      </div>
    </div>
  );
}

export default Landing;
