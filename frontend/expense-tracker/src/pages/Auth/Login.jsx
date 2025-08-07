import React, { useState } from "react";
import { AuthLayout } from "../../components";
import { Input } from "../../components/Inputs/Input";
import { Link, useNavigate } from "react-router-dom";
import { API_PATHS, validateEmail } from "../../utils";
import axiosInstance from "../../utils/axiosInstance";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";

export const Login = () => {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const {updateUser}=useContext(UserContext)
  const handleOnSubmit = async (event) => {
    event.preventDefault();
    if (!validateEmail(email)) {
      setError("Please enter a valid Email");
      return;
    }
    if (!password) {
      setError("Please enter your password");
      return;
    }

    setError("");
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });

      const { token, user } = response.data;
      if (token) {
        localStorage.setItem("token", token);
        updateUser(user)
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <AuthLayout>
      <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col  justify-center">
        <h3 className="text-xl font-semibold text-black">Welcome Back!</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          Please enter your details to log in
        </p>
        <form onSubmit={handleOnSubmit}>
          <Input
            type={"text"}
            name={"email"}
            placeholder={"tomasorpa@gmail.com"}
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label={"Email Address"}
          />
          <Input
            type={"password"}
            name={"password"}
            placeholder={""}
            value={password}
            label={"Password"}
            onChange={({ target }) => setPassword(target.value)}
          />

          {error && <p className="text-red-600 text-xs pb-2">{error}</p>}
          <button className="btn-primary">Login</button>
          <p className="text-[13px] text-slate-800 mt-3 text-center">
            Don't have an account?
            <Link
              className="font-semibold text-primary underline cursor-pointer pl-1"
              to="/signup"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};
