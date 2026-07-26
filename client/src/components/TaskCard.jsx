import axios from "axios";

function TaskCard({ task, tasks, setTasks }) {

  const handleDelete = async () => {

    try {

      await axios.delete(
        `http://localhost:5000/api/tasks/${task._id}`
      );

      const updatedTasks = tasks.filter(
        (item) => item._id !== task._id
      );

      setTasks(updatedTasks);

    } catch (error) {
      console.log(error);
    }

  };

  const handleComplete = async () => {

    const updatedStatus =
      task.status === "Pending"
        ? "Completed"
        : "Pending";

    try {

      const response = await axios.put(
        `http://localhost:5000/api/tasks/${task._id}`,
        {
          ...task,
          status: updatedStatus,
        }
      );

      const updatedTasks = tasks.map((item) =>

        item._id === task._id
          ? response.data
          : item

      );

      setTasks(updatedTasks);

    } catch (error) {
      console.log(error);
    }

  };

  return (
    <div className="task-card">

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <span className="status">
        {task.status}
      </span>

      <br />

      <small>
        Created :
        {" "}
        {new Date(task.createdAt).toLocaleDateString()}
      </small>

      <div className="actions">

        <button>Edit</button>

        <button onClick={handleDelete}>
          Delete
        </button>

        <button onClick={handleComplete}>
          {task.status === "Pending"
            ? "Complete"
            : "Undo"}
        </button>

      </div>

    </div>
  );
}

export default TaskCard;