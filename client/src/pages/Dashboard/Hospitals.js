import React, { useState, useEffect } from "react";
import Layout from "../../components/shared/Layout/Layout";
import API from "../../services/API";
import moment from "moment";
import axios from "axios";

const Hospitals = () => {
  const [data, setData] = useState([]);
  //find donor records
  const getHospitals = async () => {
    try {
      const res = await API.get("/api/v1/inventory/get-hospitals");
      // const res = await axios.get("/api/v1/inventory/get-hospitals", {
      //   headers: {
      //     "Cache-Control": "no-cache",
      //   },
      // });
      console.log(res.data);
      if (res.data?.success) {
        setData(res.data.hospitals || []);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getHospitals();
  }, []);
  return (
    <Layout>
      <div
        style={{
          padding: "30px",
          background: "#f4f6f9",
          minHeight: "100vh",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            background: "linear-gradient(to right, #8e2de2, #ff416c)",
            padding: "25px",
            borderRadius: "20px",
            color: "white",
            marginBottom: "30px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h1 style={{ margin: 0 }}>🏥 Hospital List</h1>
          <p style={{ marginTop: "10px" }}>View all registered hospitals</p>
        </div>

        {/* TABLE CARD */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "20px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          }}
        >
          {/* <div className="table-responsive"> */}
          {/* <table className="table">
              <thead
                style={{
                  background: "#ff416c",
                  color: "white",
                }}
              >
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Registered Date</th>
                </tr>
              </thead>

              <tbody>
                {data?.length > 0 ? (
                  data.map((record) => (
                    <tr key={record._id}>
                      <td>
                        <b>{record.hospitalName || "N/A"}</b>
                      </td>

                      <td>{record.email || "N/A"}</td>

                      <td>{record.phone || "N/A"}</td>

                      <td>{record.address || "N/A"}</td>

                      <td>
                        {record.createdAt
                          ? moment(record.createdAt).format(
                              "DD/MM/YYYY hh:mm A",
                            )
                          : "N/A"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">
                      No hospital records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table> */}
        </div>
      </div>
      {/* </div> */}
    </Layout>
  );

  //   return (
  //     <Layout>
  //       <div className="container mt-4">
  //         <h3 className="mb-3">Hospital List</h3>
  //         {/* <table className="table"> */}
  //         <table className="table table-bordered table-striped mt-3">
  //           {/* <thead>
  //             <tr>
  //               <th scope="col">Name</th>
  //               <th scope="col">Email</th>
  //               <th scope="col">Phone</th>
  //               <th scope="col">Address</th>
  //               <th scope="col">Date</th>
  //             </tr>
  //           </thead> */}

  //           {/* <tbody>
  //             {data?.map((record) => (
  //               <tr key={record._id}>
  //                 <td>{record.name || record.organisationName + " (ORG)"}</td>
  //                 <td>{record.email}</td>
  //                 <td>{record.phone}</td>
  //                 <td>{moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}</td>
  //               </tr>
  //             ))}
  //           </tbody> */}
  //           <tbody>
  //             {data?.map((record) => (
  //               <tr key={record._id}>
  //                 <td>{record.hospitalName || "N/A"}</td>

  //                 <td>{record.email || "N/A"}</td>

  //                 <td>{record.phone || "N/A"}</td>

  //                 <td>{record.address || "N/A"}</td>

  //                 <td>
  //                   {record.createdAt
  //                     ? moment(record.createdAt).format("DD/MM/YYYY hh:mm A")
  //                     : "N/A"}
  //                 </td>
  //               </tr>
  //             ))}
  //           </tbody>
  //         </table>
  //       </div>
  //     </Layout>
  // );
};

export default Hospitals;

// import React, { useState, useEffect } from "react";
// import Layout from "../../components/shared/Layout/Layout";
// import API from "../../services/API";
// import moment from "moment";

// const Hospitals = () => {
//   const [data, setData] = useState([]);

//   // GET HOSPITALS
//   const getHospitals = async () => {
//     try {
//       const res = await API.get("/api/v1/inventory/get-hospitals");

//       console.log(res.data);

//       if (res.data?.success) {
//         setData(res.data.hospitals);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getHospitals();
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
//             background: "linear-gradient(to right, #8e2de2, #ff416c)",
//             padding: "25px",
//             borderRadius: "20px",
//             color: "white",
//             marginBottom: "30px",
//             boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
//           }}
//         >
//           <h1 style={{ margin: 0 }}>🏥 Hospital List</h1>

//           <p style={{ marginTop: "10px" }}>View all registered hospitals</p>
//         </div>

//         {/* HOSPITAL CARDS */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
//             gap: "20px",
//           }}
//         >
//           {data?.length > 0 ? (
//             data.map((record) => (
//               <div
//                 key={record._id}
//                 style={{
//                   background: "white",
//                   borderRadius: "20px",
//                   padding: "25px",
//                   boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
//                   transition: "0.3s",
//                 }}
//               >
//                 {/* ICON */}
//                 <div
//                   style={{
//                     fontSize: "50px",
//                     textAlign: "center",
//                     marginBottom: "15px",
//                   }}
//                 >
//                   🏥
//                 </div>
//                 HOSPITAL NAME
//                 <h3
//                   style={{
//                     textAlign: "center",
//                     color: "#d63384",
//                     fontWeight: "bold",
//                     marginBottom: "15px",
//                   }}
//                 >
//                   {record.name || record.hospitalName || "N/A"}
//                 </h3>
//                 <hr />
//                 {/* DETAILS */}
//                 <p>
//                   <b>Email:</b> {record.email || "N/A"}
//                 </p>
//                 <p>
//                   {/* <b>Phone:</b> {record.phone || "N/A"} */}
//                   {record.phone || record?.user?.phone || "N/A"}
//                 </p>
//                 <p>
//                   <b>Address:</b> {record.address || "N/A"}
//                 </p>
//                 {/* DATE */}
//                 <p
//                   style={{
//                     color: "gray",
//                     fontSize: "14px",
//                     marginTop: "15px",
//                   }}
//                 >
//                   Registered:
//                   {record.createdAt
//                     ? moment(record.createdAt).format(" DD/MM/YYYY hh:mm A")
//                     : " N/A"}
//                 </p>
//               </div>
//             ))
//           ) : (
//             <div
//               style={{
//                 textAlign: "center",
//                 width: "100%",
//                 marginTop: "50px",
//               }}
//             >
//               <h3>No hospitals found</h3>
//             </div>
//           )}
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Hospitals;
