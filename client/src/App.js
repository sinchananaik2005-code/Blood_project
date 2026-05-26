// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import HomePage from "./pages/auth/HomePage";
// import Login from "./pages/auth/Login";
// import Register from "./pages/auth/Register";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import ProtectedRoute from "./components/Routes/ProtectedRoute";
// import PublicRoute from "./components/Routes/PublicRoute";
// import Inventory from "./pages/Inventory";
// import { Navigate } from "react-router-dom";

// import Donor from "./pages/Dashboard/Donors";
// import Hospital from "./pages/Dashboard/Hospitals";
// import OrganisationPage from "./pages/Dashboard/OrganisationPage";
// import Consumer from "./pages/Dashboard/Consumer";
// import Donation from "./pages/Dashboard/Donation";
// import Analytics from "./pages/Dashboard/Analytics";
// import DonorList from "./pages/Admin/DonorList";
// import HospitalList from "./pages/Admin/HospitalList";
// import OrgList from "./pages/Admin/OrgList";
// import AdminHome from "./pages/Admin/AdminHome";
// import { useSelector } from "react-redux";
// import LandingPage from "./pages/auth/LandingPage";

// function App() {
//   const { user } = useSelector((state) => state.auth);
//   return (
//     <>
//       <ToastContainer />
//       <Routes>
//         {/* <Route path="/" element={<HomePage />} /> */}
//         <Route
//           path="/"
//           element={user?.role === "admin" ? <AdminHome /> : <HomePage />}
//         />
//         {/* <Route path="/admin" element={<AdminHome />} /> */}
//         <Route
//           path="/admin"
//           element={user?.role === "admin" ? <AdminHome /> : <Navigate to="/" />}
//         />

//         <Route path="/donor-list" element={<DonorList />} />
//         <Route path="/hospital-list" element={<HospitalList />} />
//         <Route path="/org-list" element={<OrgList />} />

//         <Route path="/donor" element={<Donor />} />

//         <Route path="/hospital" element={<Hospital />} />

//         <Route path="/analytics" element={<Analytics />} />

//         <Route path="/consumer" element={<Consumer />} />

//         <Route path="/donation" element={<Donation />} />

//         <Route path="/organisation" element={<OrganisationPage />} />

//         <Route path="/inventory" element={<Inventory />} />

//         <Route path="/login" element={<Login />} />

//         <Route path="/register" element={<Register />} />
//       </Routes>
//     </>
//   );
// }

// export default App;

import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSelector } from "react-redux";

import LandingPage from "./pages/auth/LandingPage";
import HomePage from "./pages/auth/HomePage";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Donor from "./pages/Dashboard/Donors";
import Hospital from "./pages/Dashboard/Hospitals";
import OrganisationPage from "./pages/Dashboard/OrganisationPage";
import Consumer from "./pages/Dashboard/Consumer";
import Donation from "./pages/Dashboard/Donation";
import Analytics from "./pages/Dashboard/Analytics";

import DonorList from "./pages/Admin/DonorList";
import HospitalList from "./pages/Admin/HospitalList";
import OrgList from "./pages/Admin/OrgList";
import AdminHome from "./pages/Admin/AdminHome";

import Inventory from "./pages/Inventory";
// import Inventory from "./pages/Dashboard/Inventory";
// import { token } from "morgan";

function App() {
  const { user } = useSelector((state) => state.auth);

  return (
    <>
      <ToastContainer />

      <Routes>
        {/* ✅ HOME PAGE FIRST */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<HomePage />} />
        {/* ADMIN */}
        <Route
          path="/admin"
          element={user?.role === "admin" ? <AdminHome /> : <Navigate to="/" />}
        />

        {/* DASHBOARD */}
        <Route path="/donor-list" element={<DonorList />} />
        <Route path="/hospital-list" element={<HospitalList />} />
        <Route path="/org-list" element={<OrgList />} />

        <Route path="/donor" element={<Donor />} />
        <Route path="/hospital" element={<Hospital />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/consumer" element={<Consumer />} />
        <Route path="/donation" element={<Donation />} />
        <Route path="/organisation" element={<OrganisationPage />} />
        {/* <Route path="/inventory" element={<Inventory />} /> */}
        {/* <Route path="/hospital/inventory" element={<Inventory />} /> */}
        <Route path="/inventory" element={<Inventory />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
  // return (
  //   <>
  //     <ToastContainer />

  //     <Routes>
  //       {/* ✅ LANDING PAGE */}
  //       <Route path="/" element={<LandingPage />} />

  //       {/* ✅ AUTH */}
  //       <Route path="/login" element={<Login />} />
  //       <Route path="/register" element={<Register />} />

  //       {/* ✅ DASHBOARD */}
  //       <Route
  //         path="/dashboard"
  //         element={user ? <HomePage /> : <Navigate to="/login" />}
  //       />

  //       {/* ✅ ADMIN */}
  //       <Route
  //         path="/admin"
  //         element={
  //           user?.role === "admin" ? <AdminHome /> : <Navigate to="/login" />
  //         }
  //       />

  //       {/* ✅ ROLE PAGES */}
  //       <Route
  //         path="/donor"
  //         element={user ? <Donor /> : <Navigate to="/login" />}
  //       />
  //       <Route
  //         path="/hospital"
  //         element={user ? <Hospital /> : <Navigate to="/login" />}
  //       />
  //       <Route
  //         path="/organisation"
  //         element={user ? <OrganisationPage /> : <Navigate to="/login" />}
  //       />

  //       {/* ✅ OTHER */}
  //       <Route
  //         path="/inventory"
  //         element={user ? <Inventory /> : <Navigate to="/login" />}
  //       />
  //       <Route
  //         path="/analytics"
  //         element={user ? <Analytics /> : <Navigate to="/login" />}
  //       />
  //       <Route
  //         path="/consumer"
  //         element={user ? <Consumer /> : <Navigate to="/login" />}
  //       />
  //       <Route
  //         path="/donation"
  //         element={user ? <Donation /> : <Navigate to="/login" />}
  //       />

  //       {/* ✅ ADMIN LISTS */}
  //       <Route
  //         path="/donor-list"
  //         element={
  //           user?.role === "admin" ? <DonorList /> : <Navigate to="/login" />
  //         }
  //       />
  //       <Route
  //         path="/hospital-list"
  //         element={
  //           user?.role === "admin" ? <HospitalList /> : <Navigate to="/login" />
  //         }
  //       />
  //       <Route
  //         path="/org-list"
  //         element={
  //           user?.role === "admin" ? <OrgList /> : <Navigate to="/login" />
  //         }
  //       />
  //     </Routes>
  //   </>
  // );
}

export default App;
