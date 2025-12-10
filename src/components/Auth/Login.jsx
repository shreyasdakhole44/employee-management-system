import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const SubmitHandler = (e) => {
    e.preventDefault();

    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 rounded-2xl border-emerald-600 p-20">
        <form
          onSubmit={SubmitHandler}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="outline-none bg-transparent text-xl placeholder:text-gray-400 
                       border-2 py-3 px-5 border-emerald-600 rounded-full"
            type="email"
            placeholder="enter your email"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="outline-none bg-transparent text-xl placeholder:text-gray-400 
                       border-2 py-3 px-5 mt-3 border-emerald-600 rounded-full"
            type="password"
            placeholder="enter your password"
          />

          <button
            className="mt-5 text-white text-xl py-3 px-5 bg-emerald-600 
                       rounded-full"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
