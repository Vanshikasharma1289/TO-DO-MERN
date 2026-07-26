import TaskCard from "./TaskCard";

function TaskList({ tasks, setTasks, search, filter }) {

  let filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  if (filter === "Pending") {
    filteredTasks = filteredTasks.filter(
      (task) => task.status === "Pending"
    );
  }

  if (filter === "Completed") {
    filteredTasks = filteredTasks.filter(
      (task) => task.status === "Completed"
    );
  }

  if (filteredTasks.length === 0) {
    return (
      <div className="task-list">
        <p>No tasks found.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {filteredTasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          tasks={tasks}
          setTasks={setTasks}
        />
      ))}
    </div>
  );
}

export default TaskList;