import React, { useContext, useState } from "react";
import Logo from "../../assets/olx-logo.png";
import { FirebaseContext } from "../../shared/FirebaseContext";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../../firebase/config";
import { addDoc, collection } from "firebase/firestore";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const { db } = useContext(FirebaseContext);
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    if (!value.trim()) {
      setUsernameError("Please Enter a Username");
    } else {
      setUsernameError("");
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (!validateEmail(value)) {
      setEmailError("Please enter a valid Email");
    } else {
      setEmailError("");
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    setPhone(value);
    if (value.length !== 10 || isNaN(value)) {
      setPhoneError("Please enter a valid 10-digit phone number");
    } else {
      setPhoneError("");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    let isValid = true;

    setUsernameError("");
    setEmailError("");
    setPhoneError("");
    setPasswordError("");

    if (!username.trim()) {
      setUsernameError("Please Enter a Username");
      isValid = false;
    }

    if (!validateEmail(email)) {
      setEmailError("Please Enter a valid Email");
      isValid = false;
    }

    if (phone.length !== 10 || isNaN(phone)) {
      setPhoneError("Please Enter a valid 10 digit Phone number");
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
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;
      console.log("User Signed Up: ", user);

      await updateProfile(user, { displayName: username });
      console.log("User profile updated with display name", username);

      await addDoc(collection(db, "users"), {
        uid: user.uid,
        username,
        email,
        phone,
      });

      console.log("User data added to Firestore");

      toast.success("Signup Successful! Redirecting to Login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setEmailError("The email is already in use. Please try a different one");
        toast.error("Email already in use.");
      } else {
        console.error("Error signing up:", error.message);
        toast.error(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 sm:p-8 border border-gray-200">
        <img
          src={Logo}
          width="150"
          height="150"
          alt="Logo"
          className="mx-auto mb-5"
        />

        <form onSubmit={handleSubmit} noValidate>
          <label
            htmlFor="username"
            className="block text-gray-800 font-semibold mb-1"
          >
            Username
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-md p-2.5 focus:border-[#002f34] focus:ring-[#002f34] outline-none text-gray-900"
            value={username}
            onChange={handleUsernameChange}
            id="username"
            name="name"
          />
          {usernameError && (
            <p className="text-red-600 text-sm mt-1">{usernameError}</p>
          )}

          <label
            htmlFor="email"
            className="block text-gray-800 font-semibold mt-4 mb-1"
          >
            Email
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-md p-2.5 focus:border-[#002f34] focus:ring-[#002f34] outline-none text-gray-900"
            value={email}
            onChange={handleEmailChange}
            id="email"
            name="email"
          />
          {emailError && (
            <p className="text-red-600 text-sm mt-1">{emailError}</p>
          )}

          <label
            htmlFor="phone"
            className="block text-gray-800 font-semibold mt-4 mb-1"
          >
            Phone
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-md p-2.5 focus:border-[#002f34] focus:ring-[#002f34] outline-none text-gray-900"
            value={phone}
            onChange={handlePhoneChange}
            id="phone"
            name="phone"
          />
          {phoneError && (
            <p className="text-red-600 text-sm mt-1">{phoneError}</p>
          )}

          <label
            htmlFor="password"
            className="block text-gray-800 font-semibold mt-4 mb-1"
          >
            Password
          </label>
          <input
            type="password"
            className="w-full border border-gray-300 rounded-md p-2.5 focus:border-[#002f34] focus:ring-[#002f34] outline-none text-gray-900"
            value={password}
            onChange={handlePasswordChange}
            id="password"
            name="password"
          />
          {passwordError && (
            <p className="text-red-600 text-sm mt-1">{passwordError}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 mt-6 bg-[#002f34] text-white font-semibold rounded-md hover:bg-[#01424a] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>

          {loading && (
            <p className="text-sm text-gray-500 mt-3 text-center">
              Signing up, please wait...
            </p>
          )}
        </form>

        <p className="text-center text-gray-700 mt-5 text-sm">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-[#002f34] font-semibold hover:text-[#ff9900] transition-colors duration-300"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
