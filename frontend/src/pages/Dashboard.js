import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const fetchTasks = useCallback(async () => {
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:5000/api/v1/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error fetching tasks");
    }
  }, [token]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (e) => {
    e.preventDefault();
    if (!title) return setMessage("Title is required");
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/tasks",
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message);
      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error creating task");
    }
  };

  const deleteTask = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/v1/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage(res.data.message);
      fetchTasks();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error deleting task");
    }
  };

  return (
    <div>
      <h2>Dashboard</h2>
      {message && <p>{message}</p>}

      <form onSubmit={createTask}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <h3>Your Tasks</h3>
      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        tasks.map((task) => (
          <div className="task" key={task._id}>
            <p>{task.title}</p>
            <p>{task.description}</p>
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;
