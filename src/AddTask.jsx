import { useState } from "react";
import { useNavigate } from "react-router-dom";
function AddTask({ onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const navigate = useNavigate();
  async function handleSubmit(e) {
    // console.log(title, description, deadline);
    if (!localStorage.getItem("token")) {
      console.log("User not logged in");
      navigate("/");
      return;
    }
    e.preventDefault();
    const response = await fetch("http://localhost:3000/task", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        title: title,
        description: description,
        deadline: deadline,
      }),
    });
    if (!response.ok) {
      console.log(response);
      throw new Error("Error creating task");
    }
    try {
      const data = await response.json();
      console.log(data);
      onClose();
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-lg p-6 w-96 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-gray-500"
          >
            ✕
          </button>

          <h2 className="text-xl font-semibold mb-4">Add Todo</h2>
          <form method="POST" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Title"
              className="w-full border p-2 rounded my-4"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Description"
              className="w-full border p-2 rounded my-4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Deadline"
              className="w-full border p-2 rounded my-4"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
            <button type="submit" className="bg-amber-600 p-5 rounded-2xl ">
              Submit
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddTask;
