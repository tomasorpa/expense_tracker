import { AuthLayout } from "../../components";
import { Input } from "../../components/Inputs/Input";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ProfilePhotoSelector } from "../../components/Inputs/ProfilePhotoSelector";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import uploadImage from "../../utils/uploadImage";

export const SignUp = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // ✅ Corregido
  const [image, setImage] = useState(null);
  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();
  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleOnSubmit = async (event) => {
    event.preventDefault();

    let profileImageUrl = "";

    const trimmedFullName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedFullName) {
      setError("Please enter your full name");
      return;
    }

    if (!validateEmail(trimmedEmail)) {
      setError("Please enter a valid Email");
      return;
    }

    if (password.length < 8) {
      setError("Please enter at least 8 characters");
      return;
    }

    try {
      if (image) {
        const imgUploadRes = await uploadImage(image);
        profileImageUrl = imgUploadRes.imageUrl || "";
      }

      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName: trimmedFullName,
        email: trimmedEmail,
        password,
        profileImageUrl,
      });
      const { user, token } = response.data;
      if (token) {
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
      setError("");
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
    setError(""); // si todo bien, limpia el error
    // Aquí puedes continuar con tu lógica de registro
    ({ fullName, email, password, image });
  };

  return (
    <AuthLayout>
      <div className="lg:w-[70%] mt-2 md:mt-10">
        <h3 className="font-semibold text-xl">Create an Account</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          Join us today by entering your details below.
        </p>

        <form
          onSubmit={handleOnSubmit}
          className="flex flex-col justify-center"
        >
          <ProfilePhotoSelector image={image} setImage={setImage} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              placeholder="Tomas Ortega"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              name="fullName"
            />
            <Input
              label="Email"
              placeholder="tomasorpa@gmail.com"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              name="email"
            />
          </div>

          <Input
            label="Password"
            placeholder="Min 8 Characters"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="password"
          />

          {/* Mostrar error si existe */}
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <button className="btn-primary">Sign Up</button>

          <p className="text-[13px] text-slate-800 mt-3 text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};
