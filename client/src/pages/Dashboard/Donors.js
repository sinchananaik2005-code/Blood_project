import React, { useEffect, useState } from "react";
import Layout from "../../components/shared/Layout/Layout";
import API from "../../services/API";
import moment from "moment";
import { FaUserAlt } from "react-icons/fa";
import "./Donor.css";

const Donor = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [data, setData] = useState([]);
  //find donor records
  const getDonors = async () => {
    try {
      const res = await API.get("/api/v1/inventory/get-inventory");
      console.log("Donor response:", res.data);

      if (res.data?.success) {
        setData(res.data.inventory);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    console.log("TOKEN IN DONOR:", localStorage.getItem("token"));
    getDonors();
  }, []);

  return (
    <Layout>
      <div className="donor-page">
        {/* HEADER */}
        <div className="donor-header">
          <div>
            {/* <h1>🩸 Donor Dashboard</h1> */}
            <h1>
              {user?.role === "admin"
                ? "🩸 Admin Dashboard"
                : user?.role === "hospital"
                  ? "🏥 Hospital Dashboard"
                  : "🩸 Donor Dashboard"}
            </h1>

            <p>
              {user?.role === "admin"
                ? "Manage complete blood bank system"
                : user?.role === "hospital"
                  ? "View blood requests and analytics"
                  : "Manage blood donor records easily"}
            </p>
          </div>

          <div className="donor-icon">
            {user?.role === "hospital" ? "🏥" : <FaUserAlt />}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          {data?.map((record) => (
            <div
              key={record._id}
              style={{
                background: "white",
                borderRadius: "20px",
                padding: "30px",
                textAlign: "center",
                boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
              }}
            >
              <h2 style={{ color: "#d63384" }}>{record?.bloodGroup}</h2>

              <h1 style={{ marginTop: "15px" }}>{record?.quantity} ML</h1>

              <p style={{ color: "gray" }}>Blood Available</p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "20px",
                }}
              >
                <div>
                  <h4 style={{ color: "green" }}>IN</h4>
                  <p>{record?.quantity} ML</p>
                </div>

                <div>
                  <h4 style={{ color: "red" }}>OUT</h4>
                  <p>0 ML</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Donor;

// import React, { useEffect, useState } from "react";
// import Layout from "../../components/shared/Layout/Layout";
// import API from "../../services/API";
// import moment from "moment";
// import { FaUserAlt } from "react-icons/fa";
// import "./Donor.css";

// const Donor = () => {
//   const user = JSON.parse(localStorage.getItem("user"));
//   const [data, setData] = useState([]);

//   // GET DONOR LIST
//   const getDonors = async () => {
//     try {
//       const res = await API.get("/api/v1/inventory/get-inventory");

//       console.log("Donor response:", res.data);

//       if (res.data?.success) {
//         setData(res.data.inventory);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getDonors();
//   }, []);

//   return (
//     <Layout>
//       <div
//         style={{
//           padding: "30px",
//           background: "#f4f6f9",
//           minHeight: "100vh",
//         }}
//       >
//         {/* HEADER */}
//         <div
//           style={{
//             background: "linear-gradient(to right, #d63384, #6f42c1)",
//             padding: "30px",
//             borderRadius: "20px",
//             color: "white",
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "30px",
//             boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
//           }}
//         >
//           <div>
//             <h1 style={{ margin: 0 }}>
//               {user?.role === "admin" ? "🩸 Donor Management" : "🩸 Donor List"}
//             </h1>

//             <p style={{ marginTop: "10px" }}>
//               View all blood donors and their details
//             </p>
//           </div>

//           <div
//             style={{
//               fontSize: "45px",
//               background: "rgba(255,255,255,0.2)",
//               padding: "20px",
//               borderRadius: "50%",
//             }}
//           >
//             <FaUserAlt />
//           </div>
//         </div>

//         {/* DONOR CARDS */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
//             gap: "25px",
//           }}
//         >
//           {data?.length > 0 ? (
//             data.map((record) => (
//               <div
//                 key={record?._id}
//                 style={{
//                   background: "white",
//                   borderRadius: "20px",
//                   padding: "25px",
//                   boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
//                   transition: "0.3s",
//                 }}
//               >
//                 {/* PROFILE */}
//                 <div
//                   style={{
//                     textAlign: "center",
//                     marginBottom: "20px",
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: "70px",
//                       height: "70px",
//                       borderRadius: "50%",
//                       background: "#f8d7da",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       margin: "auto",
//                       fontSize: "30px",
//                       color: "#d63384",
//                     }}
//                   >
//                     <FaUserAlt />
//                   </div>

//                   <h3
//                     style={{
//                       marginTop: "15px",
//                       color: "#333",
//                     }}
//                   >
//                     {record?.donorName || record?.name || "Blood Donor"}
//                   </h3>
//                 </div>

//                 {/* DETAILS */}
//                 <div style={{ lineHeight: "2" }}>
//                   <p>
//                     <b>Email:</b> {record?.email || "N/A"}
//                   </p>

//                   <p>
//                     <b>Phone:</b>{" "}
//                     {record?.user?.phone || record?.phone || "N/A"}
//                   </p>

//                   <p>
//                     <b>Blood Group:</b>{" "}
//                     <span
//                       style={{
//                         background: "#ffe5e5",
//                         color: "#d81b60",
//                         padding: "5px 12px",
//                         borderRadius: "20px",
//                         fontWeight: "bold",
//                       }}
//                     >
//                       {record?.bloodGroup || "N/A"}
//                     </span>
//                   </p>

//                   <p>
//                     <b>Quantity:</b>{" "}
//                     <span
//                       style={{
//                         background: "#ede7f6",
//                         color: "#6f42c1",
//                         padding: "5px 12px",
//                         borderRadius: "20px",
//                         fontWeight: "bold",
//                       }}
//                     >
//                       {record?.quantity || 0} ML
//                     </span>
//                   </p>

//                   <p>
//                     <b>Date:</b>{" "}
//                     {record?.createdAt
//                       ? moment(record.createdAt).format("DD/MM/YYYY hh:mm A")
//                       : "N/A"}
//                   </p>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div
//               style={{
//                 background: "white",
//                 padding: "40px",
//                 borderRadius: "20px",
//                 textAlign: "center",
//                 gridColumn: "1/-1",
//               }}
//             >
//               <h3>No Donor Records Found</h3>
//             </div>
//           )}
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Donor;
