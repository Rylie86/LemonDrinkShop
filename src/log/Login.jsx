import React from "react";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }
    alert(`Logged in with\nEmail: ${email}\nPassword: ${password}`);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="bg-pink-200 w-full h-200 flex justify-center items-center ">
      <div className="bg-white p-12 rounded-lg shadow-md w-full h-auto max-w-md ">
        <h2 className="text-2xl font-bold text-pink-500 text-center mb-6 uppercase">Login </h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-pink-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          
          <input
            type="password"
            placeholder="Password"
              value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-pink-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          
          <button
            type="submit"
            className="bg-pink-400 hover:bg-pink-500 text-white font-bold py-3 rounded-lg transition-colors"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-500 mt-4 text-sm">
          Don't have an account? <span className="text-pink-500 cursor-pointer">Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;