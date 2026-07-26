import { useState } from "react";
import axios from "axios";

function TaskForm({ setTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAddTask = async () => {
    if (title.trim() === "") {
      alert("Please enter task title");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/tasks",
        {
          title,
          description,
          status: "Pending",
        }
      );

      setTasks((prevTasks) => [...prevTasks, response.data]);

      setTitle("");
      setDescription("");
    } catch (error) {
      console.log(error);
      alert("Task could not be added");
    }
  };

  return (
    <div className="task-form">
      <input
        type="text"
        placeholder="Enter Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Enter Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleAddTask}>
        Add Task
      </button>
    </div>
  );
}

export default TaskForm;