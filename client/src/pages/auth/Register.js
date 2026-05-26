import React from "react";
import axios from "axios";
import { useSelector, useState } from "react-redux";
import Form from "../../components/shared/form/Form";
import { useNavigate } from "react-router-dom";
import API from "../../services/API";

const Register = () => {
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth || {});

  const handleRegister = async (e, formData) => {
    e.preventDefault();

    // DEFINE payload
    // const payload = {
    //   name: formData.name,
    //   email: formData.email,
    //   password: formData.password,
    //   phone: formData.phone,
    //   address: formData.address,
    //   role: formData.role,
    // };
    // const payload = {
    //   name: formData.name,
    //   email: formData.email,
    //   password: formData.password,
    //   phone: formData.phone, // REQUIRED
    //   address: formData.address, //  REQUIRED
    //   role: formData.role, // MUST BE donor/admin/hospital/organisation
    // };
    // console.log("FINAL PAYLOAD:", JSON.stringify(payload, null, 2));

    console.log("FINAL FORM DATA:", formData);

    try {
      const res = await axios.post(
        "http://localhost:8080/api/v1/auth/register",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (res.data.success) {
        // localStorage.setItem("token", res.data.token);
        alert("Registration Successful");
        navigate("/login");
      } else {
        alert(res.data.message);
      }

      console.log(res.data);
    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("BACKEND RESPONSE:", error.response?.data);
      console.log("MESSAGE:", error.response?.data?.message);
      alert(error.response?.data?.message || "Register Failed");
    }
  };

  return (
    <>
      {/* ERROR */}
      {error && <span>{alert(error)}</span>}

      {/* NAVBAR */}
      <div style={styles.navbar}>
        <button style={styles.backBtn} onClick={() => navigate("/")}>
          ← Back
        </button>

        <h2 style={styles.title}>Blood Bank Register</h2>
      </div>

      <div className="row g-0">
        <div className="col-md-8 form-banner">
          <img src="/assets/images/banner2.jpg" alt="registerImage" />
        </div>

        <div className="col-md-4 form-container">
          <Form
            formTitle={"Register Page"}
            submitBtn={"Register"}
            formType={"register"}
            handleSubmit={handleRegister} // ✅ FIXED
          />
        </div>
      </div>
    </>
  );
};
const styles = {
  // FULL PAGE
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #832bff, #ff416c)",
  },

  // NAVBAR
  navbar: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "15px 30px",
    background: "transparent",
    color: "#fff",
  },

  // BACK BUTTON
  backBtn: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#fff",
    color: "#832bff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  // TITLE
  title: {
    margin: 0,
    color: "#fff",
  },

  // IMAGE
  image: {
    width: "100%",
    height: "85vh",
    objectFit: "cover",
    borderRadius: "20px",
    margin: "20px",
  },

  // FORM BOX
  formContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "85vh",
  },

  // GLASS EFFECT
  formBox: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    padding: "40px",
    borderRadius: "20px",
    width: "90%",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
};

export default Register;
