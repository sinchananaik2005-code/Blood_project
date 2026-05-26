// import React, { useEffect } from "react";
// import { useDispatch } from "react-redux";
// import API from "../../services/API";
// import { getCurrentUser } from "../../redux/authActions";
// import { Navigate } from "react-router-dom";

// const ProtectedRoute = ({ children }) => {
//   const dispatch = useDispatch();

//   const token = localStorage.getItem("token"); // ✅ MOVE HERE

//   // GET CURRENT USER
//   const getUser = async () => {
//     try {
//       const { data } = await API.get("/api/v1/auth/current-user", {
//         headers: {
//           Authorization: `Bearer ${token}`, // ✅ now token is correct
//         },
//       });

//       if (data?.success) {
//         dispatch(getCurrentUser(data));
//       }
//     } catch (error) {
//       localStorage.clear();
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       getUser(); // ✅ only call if token exists
//     }
//   }, []);

//   if (token) {
//     return children;
//   } else {
//     return <Navigate to="/login" />;
//   }
// };

// export default ProtectedRoute;

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import API from "../../services/API";
import { getCurrentUser } from "../../redux/authActions";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true); // ADD

  const token = localStorage.getItem("token");

  const getUser = async () => {
    try {
      const { data } = await API.get("/api/v1/auth/current-user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data?.success) {
        dispatch(getCurrentUser(data));
      }
      setLoading(false); //  done loading
    } catch (error) {
      localStorage.clear();
      setLoading(false); // stop loading even on error
    }
  };

  useEffect(() => {
    if (token && !user) {
      dispatch(getCurrentUser()).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token, user, dispatch]);

  if (loading) return <h1>Loading...</h1>;

  if (!token) return <Navigate to="/login" />;

  if (!user) return <Navigate to="/login" />;

  return children;
};

export default ProtectedRoute;
