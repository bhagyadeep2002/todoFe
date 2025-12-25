import "./Login.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    });
    if (!response.ok) {
      if (response.status === 409) {
        alert("Username already exists");
      } else {
        console.log(response);
      }
      throw new Error("Failed to Register");
    }
    try {
      const data = await response.json();
      localStorage.setItem("token", data.token);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      <div className="bg-blue-500 h-screen w-screen">
        <div className="h-screen flex flex-col justify-center items-center">
          <form method="POST" onSubmit={handleSubmit}>
            <div className="flex flex-col justify-center items-center bg-white rounded-md p-8">
              <h1 className="text-xl font-bold">Register</h1>

              <div className="flex items-stretch mt-5">
                <label
                  className="bg-gray-400 p-2 rounded-l-sm font-semibold"
                  htmlFor="username"
                >
                  Username
                </label>
                <input
                  className="bg-gray-200 p-2 rounded-r-sm"
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="flex items-stretch mt-5">
                <label
                  className="bg-gray-400 p-2 rounded-l-sm font-semibold"
                  htmlFor="password"
                >
                  Password
                </label>
                <input
                  className="bg-gray-200 p-2 rounded-r-sm"
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                className="bg-blue-600 font-bold py-2 px-4 rounded-md mt-8 text-white"
                type="submit"
              >
                Sign-In
              </button>
            </div>
          </form>
          <p className="text-white font-semibold mt-5">
            Already a member?
            <Link
              to="/"
              className="font-semibold text-white hover:text-gray-800 px-2"
            >
              Sign-In
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;
