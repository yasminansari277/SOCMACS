
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Player } from "@lottiefiles/react-lottie-player";

import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
  FaArrowLeft
} from "react-icons/fa";

import catAnimation from "../assets/cat.json";

/* =========================
   MAIN AUTH COMPONENT
========================= */
export default function Auth() {
  const navigate = useNavigate();

  // toggle state (login / signup)
  const [isSignUp, setIsSignUp] = useState(false);

  // form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // messages
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* =========================
     FORM SUBMIT HANDLER
  ========================= */
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // SIGNUP LOGIC
    if (isSignUp) {
      if (!name || !email || !password || !confirmPassword) {
        return setError("All fields are required");
      }

      if (password !== confirmPassword) {
        return setError("Passwords do not match");
      }

      // store user in localStorage
      localStorage.setItem(
        "user",
        JSON.stringify({ name, email, password })
      );

      setSuccess("Account created successfully!");

      // switch to login after success
      setTimeout(() => setIsSignUp(false), 800);
    }

    // LOGIN LOGIC
    else {
      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (!storedUser) return setError("No account found");

      if (
        storedUser.email !== email ||
        storedUser.password !== password
      ) {
        return setError("Invalid credentials");
      }

      setSuccess("Login successful!");

      setTimeout(() => navigate("/"), 1000);
    }
  };

  /* =========================
     UI START
  ========================= */
  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-100 px-4 relative">

      {/* BACK BUTTON */}
      <Link to="/" className="absolute top-20 left-6 z-10">
        <FaArrowLeft /> Back
      </Link>

      {/* MAIN CARD */}
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden relative flex min-h-137.5">

        {/* =========================
            SLIDING WRAPPER
        ========================= */}
        <motion.div
          animate={{ x: isSignUp ? "-50%" : "0%" }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="w-[200%] flex"
        >

          {/* =========================
              LOGIN FORM
          ========================= */}
          <div className="w-1/2 flex items-center justify-center p-8">

            {!isSignUp && (
              <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">

                <h2 className="text-2xl font-bold text-center">
                  Login
                </h2>

                {/* EMAIL */}
                <Input
                  icon={<FaEnvelope />}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                />

                {/* PASSWORD */}
                <Input
                  icon={<FaLock />}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  isPassword
                />

                {/* ERROR / SUCCESS */}
                {error && <p className="text-red-500 text-sm">{error}</p>}
                {success && <p className="text-green-600 text-sm">{success}</p>}

                {/* BUTTON */}
                <button className="w-full bg-indigo-600 text-white py-3 rounded-xl">
                  Login
                </button>

                {/* SWITCH */}
                <p className="text-sm text-center">
                  Don't have account?
                  <button
                    type="button"
                    onClick={() => setIsSignUp(true)}
                    className="text-indigo-600 ml-2"
                  >
                    Sign Up
                  </button>
                </p>

              </form>
            )}

          </div>

          {/* =========================
              SIGNUP FORM
          ========================= */}
          <div className="w-1/2 flex items-center justify-center p-8">

            {isSignUp && (
              <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">

                <h2 className="text-2xl font-bold text-center">
                  Create Account
                </h2>

                {/* NAME */}
                <Input
                  icon={<FaUser />}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                />

                {/* EMAIL */}
                <Input
                  icon={<FaEnvelope />}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                />

                {/* PASSWORD */}
                <Input
                  icon={<FaLock />}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  isPassword
                />

                {/* CONFIRM PASSWORD */}
                <Input
                  icon={<FaLock />}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm Password"
                  isPassword
                />

                {/* ERROR / SUCCESS */}
                {error && <p className="text-red-500 text-sm">{error}</p>}
                {success && <p className="text-green-600 text-sm">{success}</p>}

                {/* BUTTON */}
                <button className="w-full bg-indigo-600 text-white py-3 rounded-xl">
                  Create Account
                </button>

                {/* SWITCH */}
                <p className="text-sm text-center">
                  Already have account?
                  <button
                    type="button"
                    onClick={() => setIsSignUp(false)}
                    className="text-indigo-600 ml-2"
                  >
                    Login
                  </button>
                </p>

              </form>
            )}

          </div>
        </motion.div>

        {/* =========================
            RIGHT PANEL (CAT)
        ========================= */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-indigo-600 text-white flex flex-col items-center justify-center text-center p-6">

          <h2 className="text-3xl font-bold mb-4">
            {isSignUp ? "Welcome Back!" : "Join Us!"}
          </h2>

          {/* TOGGLE BUTTON */}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="border px-6 py-2 rounded-full mb-6"
          >
            {isSignUp ? "Login" : "Sign Up"}
          </button>

          {/* CAT ANIMATION */}
          <div className="w-80 h-70">
            <Player autoplay loop src={catAnimation} />
          </div>

        </div>

      </div>
    </section>
  );
}

/* =========================
   INPUT COMPONENT
========================= */
function Input({ icon, isPassword, ...props }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">

      {/* ICON */}
      <div className="absolute left-3 top-3 text-gray-400">
        {icon}
      </div>

      {/* INPUT */}
      <input
        {...props}
        type={isPassword ? (show ? "text" : "password") : "text"}
        className="w-full pl-10 pr-10 py-3 bg-gray-100 rounded-xl outline-none"
      />

      {/* SHOW/HIDE PASSWORD */}
      {isPassword && (
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-3"
        >
          {show ? <FaEyeSlash /> : <FaEye />}
        </button>
      )}
    </div>
  );
}