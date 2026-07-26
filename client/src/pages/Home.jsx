import { useState, useEffect } from "react";
import axios from "axios";
import TaskForm from "../components/TaskForm";
import Stats from "../components/Stats";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import TaskList from "../components/TaskList";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const fetchTasks = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const pendingCount = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="container">
      <h1>My To-Do List</h1>

      <TaskForm setTasks={setTasks} />

      <Stats
        pendingCount={pendingCount}
        completedCount={completedCount}
      />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <FilterButtons
        filter={filter}
        setFilter={setFilter}
      />

      <TaskList
        tasks={tasks}
        setTasks={setTasks}
        search={search}
        filter={filter}
      />
    </div>
  );
}

export default Home;