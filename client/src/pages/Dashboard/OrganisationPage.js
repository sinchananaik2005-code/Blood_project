// import React, { useEffect, useState } from "react";
// import Layout from "../../components/shared/Layout/Layout";
// import API from "../../services/API";

// const OrganisationPage = () => {
//   const [data, setData] = useState([]);

//   // GET ORGANISATIONS
//   const getOrg = async () => {
//     try {
//       const res = await API.get("/api/v1/inventory/get-organisation");

//       if (res.data.success) {
//         setData(res.data.organisation);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getOrg();
//   }, []);

//   return (
//     <Layout>
//       <div className="container mt-4">
//         <h2
//           style={{
//             color: "#b30000",
//             fontWeight: "bold",
//             marginBottom: "25px",
//           }}
//         >
//           Organisation Details
//         </h2>

//         <div className="row">
//           {data?.length > 0 ? (
//             data.map((org) => (
//               <div className="col-md-4 mb-4" key={org._id}>
//                 <div
//                   className="card shadow"
//                   style={{
//                     borderRadius: "15px",
//                     border: "none",
//                   }}
//                 >
//                   <div className="card-body">
//                     <h4 style={{ color: "#b30000" }}>{org.organisationName}</h4>

//                     <hr />

//                     <p>
//                       <strong>Email:</strong> {org.email}
//                     </p>

//                     <p>
//                       <strong>Phone:</strong> {org.phone}
//                     </p>

//                     <p>
//                       <strong>Address:</strong> {org.address}
//                     </p>

//                     <p>
//                       <strong>Role:</strong> {org.role}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <h4>No Organisation Found</h4>
//           )}
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default OrganisationPage;

import React, { useEffect, useState } from "react";
import Layout from "../../components/shared/Layout/Layout";
import API from "../../services/API";

const OrganisationPage = () => {
  const [data, setData] = useState([]);

  // GET ORGANISATION DETAILS
  const getOrg = async () => {
    try {
      const res = await API.get("/api/v1/inventory/get-organisation");

      console.log(res.data);

      if (res.data?.success) {
        setData(res.data.organisation);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getOrg();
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
        {/* PAGE TITLE */}
        <h1
          style={{
            color: "#b30000",
            fontWeight: "bold",
            marginBottom: "30px",
          }}
        >
          Organisation Details
        </h1>

        {/* ORGANISATION CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
            gap: "25px",
          }}
        >
          {data?.length > 0 ? (
            data.map((org) => (
              <div
                key={org._id}
                style={{
                  background: "white",
                  borderRadius: "20px",
                  padding: "30px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
                }}
              >
                {/* ICON */}
                <div
                  style={{
                    textAlign: "center",
                    marginBottom: "20px",
                    fontSize: "60px",
                  }}
                ></div>

                {/* ORGANISATION NAME */}
                <h2
                  style={{
                    textAlign: "center",
                    color: "#d63384",
                    marginBottom: "20px",
                    fontWeight: "bold",
                  }}
                >
                  {org?.organisationName || "N/A"}
                </h2>

                <hr />

                {/* DETAILS */}
                <div
                  style={{
                    lineHeight: "2.2",
                    fontSize: "18px",
                  }}
                >
                  <p>
                    <strong>Email:</strong> {org?.email || "N/A"}
                  </p>

                  <p>
                    <strong>Phone:</strong> {org?.phone || "N/A"}
                  </p>

                  <p>
                    <strong>Address:</strong> {org?.address || "N/A"}
                  </p>

                  <p>
                    <strong>Role:</strong> {org?.role || "Organisation"}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div
              style={{
                background: "white",
                padding: "40px",
                borderRadius: "20px",
                textAlign: "center",
                width: "100%",
              }}
            >
              <h3>No Organisation Found</h3>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default OrganisationPage;
