// // import React, { useState } from "react";
// // import axios from "axios";
// // import Form from "../../components/shared/form/Form";
// // import { useNavigate } from "react-router-dom";
// // import API from "../../services/API";

// // const Login = () => {
// //   const navigate = useNavigate();

// //   //  state added
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");

// //   //  working handleSubmit
// //   const handleSubmit = async (e, formData) => {
// //     e.preventDefault();

// //     try {
// //       const res = await axios.post(
// //         "http://localhost:8080/api/v1/auth/login",
// //         formData,
// //         {
// //           headers: {
// //             "Content-Type": "application/json",
// //           },
// //         },
// //       );
// //       // const res = await axios.post("http://localhost:8080/api/v1/auth/login", {
// //       // const res = await API.post("/api/v1/auth/login", {
// //       //   email: formData.email,
// //       //   password: formData.password,
// //       // });

// //       console.log("LOGIN RESPONSE:", res.data);

// //       if (res.data.success) {
// //         const token = res.data.token;
// //         const user = res.data.user;

// //         if (!token) {
// //           console.log("Token not found");
// //           return;
// //         }

// //         localStorage.setItem("token", token);
// //         localStorage.setItem("user", JSON.stringify(res.data.user));

// //         console.log("Saved TOKEN:", localStorage.getItem("token"));

// //         alert("Login Successful");
// //         // if (user.role === "admin") {
// //         //   navigate("/admin");
// //         // } else {
// //         //   navigate("/");
// //         // }
// //       }
// //       navigate("/donor");
// //     } catch (error) {
// //       console.log("LOGIN ERROR:", error.response?.data);
// //     }
// //   };
// //   return (
// //     <>
// //       <div className="row">
// //         <div className="col-md-8 form-banner">
// //           <img src="./assets/images/banner1.jpg" alt="Login Image" />
// //         </div>
// //         <div className="col-md-4 form-container">
// //           <Form
// //             formTitle={"Login Page"}
// //             submitBtn={"Login"}
// //             formType={"login"}
// //             handleSubmit={handleSubmit}
// //           />
// //         </div>

// //         {/* <button type="submit" className="btn btn-primary">
// //           Submit
// //         </button> */}
// //       </div>
// //     </>
// //   );
// // };

// // export default Login;

// import React from "react";
// import axios from "axios";
// import Form from "../../components/shared/form/Form";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();

//   // HANDLE SUBMIT
//   const handleSubmit = async (e, formData) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post(
//         "http://localhost:8080/api/v1/auth/login",
//         formData,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         },
//       );

//       console.log("LOGIN RESPONSE:", res.data);

//       if(res.data.success) {
//         const token = res.data.token;
//         const user = res.data.user;
//         localStorage.setItem("token", token);
//         localStorage.setItem("user", JSON.stringify(user));
//         alert("Login Successful");
//         navigate("/donor");
//       } else {
//         alert(res.data.message);
//       }
//      catch(error){
// console.log("LOGIN ERROR:", error.response?.data);
// alert("Invalid Email")
//      }
//     }

//   return (
//     <>
//       {/* NAVBAR */}
//       <div style={styles.navbar}>
//         <button style={styles.backBtn} onClick={() => navigate("/")}>
//           ← Back
//         </button>

//         <h2 style={styles.title}>Blood Bank Login</h2>
//       </div>

//       {/* LOGIN SECTION */}
//       <div className="row">
//         {/* LEFT IMAGE */}
//         <div className="col-md-8 form-banner">
//           <img
//             src="./assets/images/banner1.jpg"
//             alt="Login"
//             style={styles.image}
//           />
//         </div>

//         {/* RIGHT FORM */}
//         <div className="col-md-4 form-container">
//           <Form
//             formTitle={"Login Page"}
//             submitBtn={"Login"}
//             formType={"login"}
//             handleSubmit={handleSubmit}
//           />
//         </div>
//       </div>
//     </>
//   );
// };

// const styles = {
//   // FULL PAGE
//   container: {
//     minHeight: "100vh",
//     background: "linear-gradient(135deg, #832bff, #ff416c)",
//   },

//   // NAVBAR
//   navbar: {
//     display: "flex",
//     alignItems: "center",
//     gap: "20px",
//     padding: "15px 30px",
//     background: "transparent",
//     color: "#fff",
//   },

//   // BACK BUTTON
//   backBtn: {
//     padding: "8px 15px",
//     border: "none",
//     borderRadius: "6px",
//     backgroundColor: "#fff",
//     color: "#832bff",
//     fontWeight: "bold",
//     cursor: "pointer",
//   },

//   // TITLE
//   title: {
//     margin: 0,
//     color: "#fff",
//   },

//   // IMAGE
//   image: {
//     width: "100%",
//     height: "85vh",
//     objectFit: "cover",
//     borderRadius: "20px",
//     margin: "20px",
//   },

//   // FORM BOX
//   formContainer: {
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     height: "85vh",
//   },

//   // GLASS EFFECT
//   formBox: {
//     background: "rgba(255,255,255,0.15)",
//     backdropFilter: "blur(10px)",
//     padding: "40px",
//     borderRadius: "20px",
//     width: "90%",
//     boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
//   },
// };

// export default Login;

import React from "react";
import axios from "axios";
import Form from "../../components/shared/form/Form";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  // HANDLE SUBMIT
  const handleSubmit = async (e, formData) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8080/api/v1/auth/login",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      console.log("LOGIN RESPONSE:", res.data);

      if (res.data.success) {
        const token = res.data.token;
        const user = res.data.user;

        // SAVE DATA
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        alert("Login Successful");

        // NAVIGATE
        navigate("/donor");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.log("LOGIN ERROR:", error.response?.data);
      alert("Invalid Email or Password");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <div style={styles.navbar}>
        <button style={styles.backBtn} onClick={() => navigate("/")}>
          ← Back
        </button>

        <h2 style={styles.title}>Blood Bank Login</h2>
      </div>

      {/* LOGIN SECTION */}
      <div className="row">
        {/* LEFT IMAGE */}
        <div className="col-md-8 form-banner">
          <img
            src="./assets/images/banner1.jpg"
            alt="Login"
            style={styles.image}
          />
        </div>

        {/* RIGHT FORM */}
        <div className="col-md-4 form-container">
          <Form
            formTitle={"Login Page"}
            submitBtn={"Login"}
            formType={"login"}
            handleSubmit={handleSubmit}
          />
        </div>
      </div>
    </>
  );
};

const styles = {
  // NAVBAR
  navbar: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "15px 30px",
    background: "linear-gradient(135deg, #832bff, #ff416c)",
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
};

export default Login;
