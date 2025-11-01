import React, { useContext, useState } from "react";
import Logo from "../../assets/olx-logo.png";
import { useNavigate } from "react-router-dom";
import { FirebaseContext } from "../../shared/FirebaseContext";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/config";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { db } = useContext(FirebaseContext);
  const navigate = useNavigate();
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState("");

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (!validateEmail(value)) {
      setEmailError("Please Enter a valid Email");
    } else {
      setEmailError("");
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length < 6) {
      setPasswordError("Password should be at least 6 characters");
    } else if (!/[A-Z]/.test(value)) {
      setPasswordError("Password must include at least one uppercase letter");
    } else if (!/[0-9]/.test(value)) {
      setPasswordError("Password must include at least one number");
    } else {
      setPasswordError("");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");

    let isValid = true;

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email");
      isValid = false;
    }

    if (password.length < 6) {
      setPasswordError("Password should be at least 6 characters");
      isValid = false;
    } else if (!/[A-Z]/.test(password)) {
      setPasswordError("Password must include at least one uppercase letter");
      isValid = false;
    } else if (!/[0-9]/.test(password)) {
      setPasswordError("Password must include at least one number");
      isValid = false;
    }

    if (!isValid) return;

    try {
      setLoading(true);

      const userCredentials = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      toast.success("You have successfully Logged In!");
      console.log("User logged in:", userCredentials.user);
      navigate("/");
    } catch (error) {
      toast.error(error.message);
      console.error("Error logging in:", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white shadow-lg rounded-lg p-6 sm:p-8 border border-gray-200">
        <img
          src={Logo}
          alt="Logo"
          className="mx-auto mb-6 w-32 sm:w-40 md:w-48"
        />

        <form onSubmit={handleLogin} noValidate>
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-1"
          >
            Email
          </label>
          <input
            type="text"
            id="email"
            name="email"
            value={email}
            onChange={handleEmailChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:border-[#002f34] focus:ring-[#002f34] outline-none text-gray-900"
          />
          {emailError && (
            <p className="text-red-600 text-sm mt-1">{emailError}</p>
          )}

          <label
            htmlFor="password"
            className="block text-gray-700 font-medium mt-4 mb-1"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={handlePasswordChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:border-[#002f34] focus:ring-[#002f34] outline-none text-gray-900"
          />
          {passwordError && (
            <p className="text-red-600 text-sm mt-1">{passwordError}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 mt-6 bg-[#002f34] text-white font-semibold rounded-md hover:bg-[#01424a] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {loading && (
            <p className="text-sm text-gray-500 mt-3 text-center">
              Logging in, please wait...
            </p>
          )}
        </form>

        <a
          href="/signup"
          className="block text-center text-[#002f34] font-semibold mt-5 hover:text-[#ff9900] transition-colors duration-300"
        >
          Signup
        </a>
      </div>
    </div>
  );
};

export default Login;
