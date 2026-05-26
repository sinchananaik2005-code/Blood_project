// import React, { useState } from "react";
// import axios from "axios";

// const Inventory = () => {
//   const [bloodGroup, setBloodGroup] = useState("");
//   const [inventoryType, setInventoryType] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [email, setEmail] = useState("");
//   const [showModal, setShowModal] = useState(false);

//   const handleAdd = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       const res = await axios.post(
//         "http://localhost:8080/api/v1/inventory/create-inventory", // ✅ correct API
//         {
//           bloodGroup,
//           inventoryType,
//           quantity: Number(quantity),
//           donorEmail: email,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       console.log("SUCCESS:", res.data);
//       alert("Inventory Added Successfully");
//       window.location.reload();
//     } catch (error) {
//       console.log(error);
//       alert("Error adding inventory");
//     }
//     console.log("Inventory PAGE RUNNING");
//   };

//   return (
//     <div>
//       <h3 onClick={() => setShowModal(true)} style={{ cursor: "pointer" }}>
//         + Add Inventory
//       </h3>

//       {showModal && (
//         <div>
//           <input
//             type="text"
//             placeholder="Blood Group"
//             value={bloodGroup}
//             onChange={(e) => setBloodGroup(e.target.value)}
//           />

//           <input
//             type="text"
//             placeholder="Inventory Type (in/out)"
//             value={inventoryType}
//             onChange={(e) => setInventoryType(e.target.value)}
//           />

//           <input
//             type="number"
//             placeholder="Quantity"
//             value={quantity}
//             onChange={(e) => setQuantity(e.target.value)}
//           />

//           <input
//             type="email"
//             placeholder="Donor Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <br />
//           <br />
//         </div>
//       )}
//       <button onClick={handleAdd} className="btn btn-primary">
//         Add Inventory
//       </button>
//     </div>
//   );
// };

// export default Inventory;

import React, { useEffect, useState } from "react";
import axios from "axios";

const Inventory = () => {
  const [bloodGroup, setBloodGroup] = useState("");
  const [inventoryType, setInventoryType] = useState("in");
  const [quantity, setQuantity] = useState("");
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [bloodData, setBloodData] = useState([]);

  const handleAdd = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:8080/api/v1/inventory/create-inventory",
        {
          bloodGroup,
          inventoryType,
          quantity: Number(quantity),
          email,
          organisation: localStorage.getItem("organisationId"),
          // organisation: JSON.parse(localStorage.getItem("user"))?._id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(res.data.message);
      getBloodData();
      setShowModal(false);

      setBloodGroup("");
      setInventoryType("in");
      setQuantity("");
      setEmail("");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Error adding inventory");
    }
  };
  const getBloodData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:8080/api/v1/analytics/bloodGroups-data",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        setBloodData(res.data.bloodGroupData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBloodData();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f9fa",
        padding: "40px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ color: "#b30000", fontWeight: "bold" }}>
          Blood Inventory
        </h1>

        <button
          onClick={() => setShowModal(true)}
          style={{
            background: "#b30000",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          + Add Inventory
        </button>
      </div>

      {/* Blood Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
          gap: "20px",
        }}
      >
        {/* {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((blood) => (
          <div
            key={blood}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ color: "#b30000" }}>{blood}</h2>
            <p>Available Blood</p>
          </div>
        ))} */}
        {bloodData?.map((record, i) => (
          <div
            key={i}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2
              style={{
                color: "#b30000",
                fontWeight: "bold",
              }}
            >
              {record.bloodGroup}
            </h2>

            <h3>{record.availableBlood} ML</h3>

            <p>Available Blood</p>

            <hr />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "10px",
              }}
            >
              <span>
                <b>IN:</b> {record.totalIn} ML
              </span>

              <span>
                <b>OUT:</b> {record.totalOut} ML
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "20px",
              width: "400px",
            }}
          >
            <h2
              style={{
                color: "#b30000",
                marginBottom: "20px",
                textAlign: "center",
              }}
            >
              Add Blood Inventory
            </h2>

            {/* Blood Group */}
            <select
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              style={inputStyle}
            >
              <option value="">Select Blood Group</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </select>

            {/* Inventory Type */}
            <select
              value={inventoryType}
              onChange={(e) => setInventoryType(e.target.value)}
              style={inputStyle}
            >
              <option value="in">Blood Donation (IN)</option>
              <option value="out">Blood Request (OUT)</option>
            </select>

            {/* Quantity */}
            <input
              type="number"
              placeholder="Enter Quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              style={inputStyle}
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />

            {/* Buttons */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "20px",
              }}
            >
              <button
                onClick={() => setShowModal(false)}
                style={{
                  background: "gray",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>

              <button
                onClick={handleAdd}
                style={{
                  background: "#b30000",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

export default Inventory;
