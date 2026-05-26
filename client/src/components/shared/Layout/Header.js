// import React from "react";
// import { BiDonateBlood, BiUserCircle } from "react-icons/bi";
// import { FaRegUserCircle } from "react-icons/fa";
// import { useSelector } from "react-redux";
// import { useNavigate, useLocation, Link } from "react-router-dom";
// const Header = () => {
//   const user = useSelector((state) => state.auth);
//   const navigate = useNavigate();
//   const location = useLocation();

//   //logout handler
//   const handlerLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//     alert("Logout successful");
//   };
//   const handleHome = () => {
//     if (user?.role === "admin") {
//       navigate("/admin");
//     } else {
//       navigate("/");
//     }
//   };

//   return (
//     <>
//       <nav className="navbar ">
//         <div className="container-fluid">
//           <div className="navbar-brand h1">
//             <BiDonateBlood color="red" /> Blood Bank App
//           </div>
//           <ul className="navbar-nav flex-row">
//             <li className="nav-item mx-3">
//               <p className="nav-link">
//                 <BiUserCircle /> Welcome{" "}
//                 {user?.name || user?.hospitalName || user?.organisationName}{" "}
//                 &nbsp;
//                 <span className="badge text-bg-secondary">{user?.role}</span>
//               </p>
//             </li>
//             {location.pathname === "/" ||
//             location.pathname === "/donor" ||
//             location.pathname === "/hospital" ? (
//               <li className="nav-item mx-3">
//                 <Link to="/analytics" className="nav-link">
//                   Analytics
//                 </Link>
//               </li>
//             ) : (
//               <li className="nav-item mx-3">
//                 <span
//                   onClick={handleHome}
//                   className="nav-link"
//                   style={{ cursor: "pointer" }}
//                 >
//                   Home
//                 </span>

//                 {/* <Link to="/" className="nav-link">
//                   Home
//                 </Link> */}
//               </li>
//             )}
//             <li className="nav-item mx-3 ">
//               <button className="btn btn-danger" onClick={handlerLogout}>
//                 Logout
//               </button>
//             </li>
//           </ul>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Header;

import React from "react";
import { BiDonateBlood, BiUserCircle } from "react-icons/bi";
import { useSelector } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";

const Header = () => {
  const user = useSelector((state) => state.auth);

  const navigate = useNavigate();
  const location = useLocation();

  // LOGOUT
  const handlerLogout = () => {
    localStorage.clear();
    navigate("/login");
    alert("Logout successful");
  };

  // HOME NAVIGATION
  const handleHome = () => {
    if (user?.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  return (
    <>
      <nav
        className="navbar navbar-expand-lg"
        style={{
          background: "linear-gradient(90deg, #7b1fa2, #d81b60, #ff1744)",
          padding: "15px 25px",
          borderRadius: "15px",
          margin: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <div className="container-fluid">
          {/* LOGO */}
          <div
            className="navbar-brand h1"
            style={{
              color: "white",
              fontWeight: "700",
              fontSize: "28px",
            }}
          >
            <BiDonateBlood
              style={{
                marginRight: "8px",
                fontSize: "32px",
              }}
            />
            Blood Bank App
          </div>

          {/* RIGHT SIDE */}
          <ul className="navbar-nav flex-row align-items-center">
            {/* USER */}
            <li className="nav-item mx-3">
              <p
                className="nav-link"
                style={{
                  color: "white",
                  fontWeight: "500",
                  marginBottom: "0",
                }}
              >
                <BiUserCircle /> Welcome
                {user?.name || user?.hospitalName || user?.organisationName}
              </p>
            </li>

            {/* ANALYTICS / HOME */}
            {location.pathname === "/" ||
            location.pathname === "/donor" ||
            location.pathname === "/hospital" ? (
              <li className="nav-item mx-3">
                <Link
                  to="/analytics"
                  className="nav-link"
                  style={{
                    color: "white",
                    fontWeight: "500",
                  }}
                >
                  Analytics
                </Link>
              </li>
            ) : (
              <li className="nav-item mx-3">
                <span
                  onClick={handleHome}
                  className="nav-link"
                  style={{
                    cursor: "pointer",
                    color: "white",
                    fontWeight: "500",
                  }}
                >
                  Home
                </span>
              </li>
            )}

            {/* LOGOUT */}
            <li className="nav-item mx-3">
              <button
                className="btn"
                onClick={handlerLogout}
                style={{
                  background: "white",
                  color: "#d81b60",
                  borderRadius: "12px",
                  padding: "10px 20px",
                  fontWeight: "600",
                  border: "none",
                }}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Header;
