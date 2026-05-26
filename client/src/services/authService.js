import { userLogin, userRegister } from "../redux/authActions";
import store from "../redux/store";
import API from "./API";
import axios from "axios";

export const getProfile = async () => {
  const token = localStorage.getItem("token");

  return axios.get("/api/v1/user/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

// export const handleLogin = async () => {

//   try {
//     if (!role || !email || !password) {
//       return alert("Please Provide all Fields");
//     }

//     const result = await store.dispatch(userLogin({ email, password, role }));

//     console.log("LOGIN RESULT:", result); // ✅ DEBUG

//     // ✅ Handle success
//     if (result.payload?.success) {
//       localStorage.setItem("token", token);
//       console.log("TOKEN STORED:", token);

//       window.location.href = "/";
//     } else {
//       alert(result.payload?.message || "Login Failed");
//     }
//   } catch (error) {
//     console.log("LOGIN ERROR:", error);
//     alert("Something went wrong");
//   }
// };
export const handleLogin = async (email, password) => {
  try {
    const res = await axios.post("/api/v1/auth/login", {
      email,
      password,
    });

    console.log("LOGIN RESPONSE:", res.data);

    if (res.data.success) {
      localStorage.setItem("token", res.data.token); // 🔥 FIX
      alert("Login Successful");
      window.location.href = "/";
    } else {
      alert(res.data.message);
    }
  } catch (error) {
    console.log(error);
    alert("Login Failed");
  }
};

export const handleRegister = async (
  e,
  name,
  role,
  email,
  password,
  phone,
  organisationName,
  address,
  hospitalName,
  website,
) => {
  e.preventDefault();
  try {
    const result = await store.dispatch(
      userRegister({
        name,
        role,
        email,
        password,
        phone,
        organisationName,
        address,
        hospitalName,
        website,
      }),
    );
    console.log("REGISTER RESULT:", result);

    if (result.payload?.success) {
      alert("Registration Successful");
    } else {
      alert(result.payload?.message || "Registration Failed");
    }
  } catch (error) {
    console.log(error);
    alert("Registration Failed");
  }
};
