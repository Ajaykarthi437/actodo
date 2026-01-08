import { useState } from "react";

function AddTodoForm(props) {
  const { activityArr, setActivityArr } = props;
  const [newactivity, setNewActivity] = useState("");

  function handlechange(event) {
    setNewActivity(event.target.value);
  }

  function addActivity() {
    if (newactivity.trim() === "") return; // optional: prevent adding empty activity
    setActivityArr([...activityArr, { id: activityArr.length + 1, activity: newactivity }]);
    setNewActivity(""); // <-- clear input AFTER adding
  }

  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-2xl font-medium">Manage Activities</h1>
      <div className="flex gap-2">
        <input
          value={newactivity}
          onChange={handlechange}
          type="text"
          className="border border-black rounded bg-transparent p-1"
          placeholder="Next activity"
        />
        <button
          onClick={addActivity}
          className="bg-black text-white p-1 border border-black"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default AddTodoForm;
