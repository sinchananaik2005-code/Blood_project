// import React, { useEffect, useState } from "react";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import Spinner from "../../components/shared/Spinner";
// import Layout from "../../components/shared/Layout/Layout";
// import Modal from "../../components/shared/modal/Modal";
// import API from "../../services/API";
// import moment from "moment";

// const HomePage = () => {
//   const { loading, error, user } = useSelector((state) => state.auth);
//   const [data, setData] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const navigate = useNavigate();

//   const getBloodRecords = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       if (!token) {
//         console.log("❌ No token found");
//         return;
//       }

//       const res = await API.get("/api/v1/inventory/get-inventory");

//       console.log("DATA:", res.data);

//       if (res.data?.success) {
//         setData(res.data?.inventory); //  important
//       }
//     } catch (error) {
//       console.log("ERROR:", error.response?.data || error.message);
//     }
//   };

//   useEffect(() => {
//     getBloodRecords();
//   }, []);
//   // ✅ correct place for redirect
//   useEffect(() => {
//     if (user?.role === "admin") {
//       navigate("/admin");
//     }
//   }, [user, navigate]);

//   // useEffect(() => {
//   //   if (user?.role === "admin") {
//   //     navigate("/admin");
//   //     return;
//   //   }
//   //   getBloodRecords();
//   // }, [user]);

//   // if (user?.role === "admin") {
//   //   return null;
//   // }
//   return (
//     <Layout>
//       {/* {user?.role === "admin" && navigate("/admin")}
//       {error && <span>{alert(error)}</span>} */}
//       {loading ? (
//         <Spinner />
//       ) : (
//         <>
//           <div className="container">
//             <button
//               className="btn btn-success ms-4 my-3"
//               onClick={() => setShowModal(true)}
//             >
//               + Add Inventory
//             </button>

//             {/* <button
//               className="btn btn-success ms-4 my-3"
//               data-bs-toggle="modal"
//               data-bs-target="#staticBackdrop"
//             >
//               + Add Inventory
//             </button> */}
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th scope="col">Blood Group</th>
//                   <th scope="col">Inventory Type</th>
//                   <th scope="col">Quantity</th>
//                   <th scope="col">Donor Email</th>
//                   <th scope="col">Time & Date</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data?.map((record) => (
//                   <tr key={record._id}>
//                     <td>{record.bloodGroup}</td>
//                     <td>{record.inventoryType}</td>
//                     <td>{record.quantity}</td>
//                     <td>{record.email}</td>
//                     <td>
//                       {moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             {showModal && (
//               <Modal
//                 setShowModal={setShowModal}
//                 getBloodRecords={getBloodRecords}
//               />
//             )}
//           </div>
//         </>
//       )}
//     </Layout>
//   );
// };
// export default HomePage;

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Spinner from "../../components/shared/Spinner";
import Layout from "../../components/shared/Layout/Layout";
import Modal from "../../components/shared/modal/Modal";
import API from "../../services/API";
import moment from "moment";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const HomePage = () => {
  const { loading, user } = useSelector((state) => state.auth);

  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  // ================= GET INVENTORY =================
  const getBloodRecords = async () => {
    try {
      const res = await API.get("/api/v1/inventory/get-inventory");

      if (res.data?.success) {
        setData(res.data.inventory);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBloodRecords();
  }, []);

  // ================= ADMIN REDIRECT =================
  useEffect(() => {
    if (user?.role === "admin") {
      navigate("/admin");
    }
  }, [user, navigate]);

  // ================= CALCULATE BLOOD =================
  const calculateBlood = (group) => {
    const filtered = data.filter((item) => item.bloodGroup === group);

    let total = 0;

    filtered.forEach((item) => {
      if (item.inventoryType === "in") {
        total += item.quantity;
      } else {
        total -= item.quantity;
      }
    });

    return total;
  };

  return (
    <Layout>
      {loading ? (
        <Spinner />
      ) : (
        <div
          style={{
            background: "#f4f6f9",
            minHeight: "100vh",
            padding: "30px",
          }}
        >
          {/* HEADER */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "30px",
            }}
          >
            <div>
              <h1
                style={{
                  color: "#b30000",
                  fontWeight: "bold",
                }}
              >
                Blood Bank Dashboard
              </h1>

              <p style={{ color: "gray" }}>Welcome {user?.name}</p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              style={{
                background: "#b30000",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "12px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              + Add Inventory
            </button>
          </div>

          {/* BLOOD GROUP CARDS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
              gap: "20px",
              marginBottom: "40px",
            }}
          >
            {bloodGroups.map((group) => (
              <div
                key={group}
                style={{
                  background: "white",
                  padding: "25px",
                  borderRadius: "20px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  textAlign: "center",
                }}
              >
                <h2
                  style={{
                    color: "#b30000",
                    fontWeight: "bold",
                  }}
                >
                  {group}
                </h2>

                <h3>{calculateBlood(group)} ML</h3>

                <p style={{ color: "gray" }}>Available Blood</p>
              </div>
            ))}
          </div>

          {/* INVENTORY TABLE */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "20px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            }}
          >
            <h3
              style={{
                marginBottom: "20px",
                color: "#b30000",
              }}
            >
              Recent Blood Records
            </h3>

            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Blood Group</th>
                    <th>Type</th>
                    <th>Quantity</th>
                    <th>Email</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {data?.map((record) => (
                    <tr key={record._id}>
                      <td>
                        <strong>{record.bloodGroup}</strong>
                      </td>

                      <td>
                        <span
                          style={{
                            background:
                              record.inventoryType === "in"
                                ? "#d4edda"
                                : "#f8d7da",
                            color:
                              record.inventoryType === "in" ? "green" : "red",
                            padding: "5px 12px",
                            borderRadius: "20px",
                            fontSize: "14px",
                          }}
                        >
                          {record.inventoryType.toUpperCase()}
                        </span>
                      </td>

                      <td>{record.quantity} ML</td>

                      <td>{record.email}</td>

                      <td>
                        {moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* MODAL */}
          {showModal && (
            <Modal
              setShowModal={setShowModal}
              getBloodRecords={getBloodRecords}
            />
          )}
        </div>
      )}
    </Layout>
  );
};

export default HomePage;
