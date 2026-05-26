// import React, { useEffect, useState } from "react";
// import Layout from "../../components/shared/Layout/Layout";
// import moment from "moment";
// import API from "../../services/API";

// const HospitalList = () => {
//   const [data, setData] = useState([]);
//   //find donor records
//   const getHospitals = async () => {
//     try {
//       const res = await API.get("/api/v1/admin/hospital-list");
//       console.log("Hospital response:", res.data);

//       if (res.data?.success) {
//         setData(res.data.hospitalData);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   useEffect(() => {
//     console.log("TOKEN IN HOSPITAL:", localStorage.getItem("token"));
//     getHospitals();
//   }, []);

//   //delete hospital
//   const handleDelete = async (id) => {
//     try {
//       let answer = window.confirm(
//         "Are you sure you want to delete this hospital?",
//       );
//       if (!answer) return;
//       const { data } = await API.delete(`/api/v1/admin/delete-donor/${id}`);
//       alert(data.message);
//       window.location.reload();
//     } catch (error) {
//       console.log(error);
//       alert("Error deleting hospital");
//     }
//   };

//   return (
//     <Layout>
//       <h1>Hospital Page</h1>
//       {/* <table className="table"> */}
//       <table className="table table-bordered table-striped mt-3">
//         <thead>
//           <tr>
//             <th scope="col">Name</th>
//             <th scope="col">Email</th>
//             <th scope="col">Phone</th>
//             <th scope="col">Date</th>
//             <th scope="col">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data?.map((record) => (
//             <tr key={record?._id}>
//               <td>
//                 {record?.name
//                   ? record.name
//                   : record?.hospitalName
//                     ? `${record.hospitalName} (Hospital)`
//                     : "N/A"}
//               </td>

//               <td>{record?.email || "N/A"}</td>

//               <td>{record?.user?.phone || "N/A"}</td>

//               <td>
//                 {record?.createdAt
//                   ? moment(record.createdAt).format("DD/MM/YYYY hh:mm A")
//                   : "N/A"}
//               </td>

//               <td>
//                 <div
//                   className="btn btn-danger"
//                   onClick={() => handleDelete(record._id)}
//                 >
//                   Delete
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </Layout>
//   );
// };

// export default HospitalList;

import React, { useEffect, useState } from "react";
import Layout from "../../components/shared/Layout/Layout";
import moment from "moment";
import API from "../../services/API";

const HospitalList = () => {
  const [data, setData] = useState([]);

  // GET HOSPITALS
  const getHospitals = async () => {
    try {
      const res = await API.get("/api/v1/admin/hospital-list");

      console.log("Hospital response:", res.data);

      if (res.data?.success) {
        setData(res.data.hospitalData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getHospitals();
  }, []);

  // DELETE HOSPITAL
  const handleDelete = async (id) => {
    try {
      const answer = window.confirm(
        "Are you sure you want to delete this hospital?",
      );

      if (!answer) return;

      const { data } = await API.delete(`/api/v1/admin/delete-hospital/${id}`);

      alert(data.message);

      getHospitals();
    } catch (error) {
      console.log(error);
      alert("Error deleting hospital");
    }
  };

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
          }}
        >
          <h1>🏥 Hospital Management</h1>
          <p>View and manage all registered hospitals</p>
        </div>

        {/* TABLE */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "20px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          }}
        >
          <div className="table-responsive">
            <table className="table table-hover">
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
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {data?.length > 0 ? (
                  data.map((record) => (
                    <tr key={record._id}>
                      {/* HOSPITAL NAME */}
                      <td>
                        {record.hospitalName ||
                          record.organisationName ||
                          record.name ||
                          "N/A"}
                      </td>

                      {/* EMAIL */}
                      <td>{record.email || "N/A"}</td>

                      {/* PHONE */}
                      <td>{record.phone || "N/A"}</td>

                      {/* DATE */}
                      <td>
                        {record.createdAt
                          ? moment(record.createdAt).format(
                              "DD/MM/YYYY hh:mm A",
                            )
                          : "N/A"}
                      </td>

                      {/* DELETE */}
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(record._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">
                      No hospitals found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HospitalList;
