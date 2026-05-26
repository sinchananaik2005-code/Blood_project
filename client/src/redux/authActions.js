import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../services/API";
import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

// const navigate = useNavigate();

export const userLogin = createAsyncThunk(
  "auth/userLogin",
  async ({ role, email, password }, { rejectWithValue }) => {
    try {
      const { data } = await API.post("/api/v1/auth/login", {
        role,
        email,
        password,
      });
      console.log("LOGIN RESPONSE:", data);

      //store token
      if (data.success) {
        alert(data.message);
        console.log("token:", data.token);
        localStorage.setItem("token", data.token);
        // toast.success(data.message);
        // window.location.replace("/");
      }
      return data;
    } catch (error) {
      if (error.response && error.response.data.message) {
        return rejectWithValue(error.response.data.message);
      } else {
        return rejectWithValue(error.message);
      }
    }
  },
);

//register
export const userRegister = createAsyncThunk(
  "auth/userRegister",
  async (
    {
      name,
      role,
      email,
      password,
      phone,
      organisationName,
      address,
      hospitalName,
      website,
    },
    { rejectWithValue },
  ) => {
    try {
      const { data } = await API.post("/api/v1/auth/register", {
        name,
        role,
        email,
        password,
        phone,
        organisationName,
        address,
        hospitalName,
        website,
      });
      if (data?.success) {
        alert("User registered successfully");
        // toast.success(data.message);
        window.location.replace("/login");
      }
      return data; //  IMPORTANT
    } catch (error) {
      console.log(error);
      if (error.response && error.response.data.message) {
        return rejectWithValue(error.response.data.message);
      } else {
        return rejectWithValue(error.message);
      }
    }
  },
);

// current user
export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/api/v1/auth/current-user");
      if (res?.data) {
        return res?.data;
      }
    } catch (error) {
      console.log(error);
      if (error.response && error.response.data.message) {
        return rejectWithValue(error.response.data.message);
      } else {
        return rejectWithValue(error.message);
      }
    }
  },
);
