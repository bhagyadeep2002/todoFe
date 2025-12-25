import { useState, useEffect } from "react";
import "./Dashboard.css";
import AddTask from "./AddTask";

import TaskCard from "./TaskCard";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  async function fetchTasks() {
    if (!localStorage.getItem("token")) {
      console.log("User not logged in");
      navigate("/");
      return;
    }
    const response = await fetch("http://localhost:3000/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    if (!response.ok) {
      console.log(response);
      throw new Error("Failed to fetch tasks");
    }
    try {
      const data = await response.json();
      // console.log(data);
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  }

  async function completeTask(id) {
    if (!localStorage.getItem("token")) {
      console.log("User not logged in");
      navigate("/");
      return;
    }
    const response = await fetch(`http://localhost:3000/task/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    if (!response.ok) {
      console.log(response);
      throw new Error("Failed to complete task");
    }
    console.log(response.json());
    fetchTasks();
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <>
      <div>
        {tasks.map((task) => {
          return (
            <TaskCard
              key={task.id}
              id={task.id}
              taskTitle={task.title}
              taskDescription={task.taskDescription}
              completeTask={completeTask}
            />
          );
        })}
      </div>
      <button
        className="absolute bottom-0 right-0 h-13 w-13 bg-indigo-800 rounded-full m-10 text-white font-bold shadow-md shadow-indigo-400"
        onClick={() => setShowModal(true)}
      >
        +
      </button>
      {showModal && (
        <AddTask
          onClose={() => {
            fetchTasks();
            setShowModal(false);
          }}
        />
      )}
    </>
  );
}

export default Dashboard;
