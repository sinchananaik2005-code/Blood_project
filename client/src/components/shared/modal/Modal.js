// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import API from "../../../services/API";
// import InputType from "../form/InputType";

// const Modal = ({ setShowModal, getBloodRecords }) => {
//   const [inventoryType, setInventoryType] = useState("in");
//   const [bloodGroup, setBloodGroup] = useState("");
//   const [quantity, setQuantity] = useState(0);
//   const [email, setemail] = useState("");
//   const { user } = useSelector((state) => state.auth);
//   const [selectedOrgId, setSelectedOrgId] = useState("");
//   const [orgList, setOrgList] = useState([]);

//   const handleSubmit = async (e) => {
//     // console.log("CLICK WORKING");
//     const token = localStorage.getItem("token");

//     const storedUser = JSON.parse(localStorage.getItem("user"));
//     const currentUser = user || storedUser;
//     try {
//       if (!bloodGroup || !quantity) {
//         return alert("Please provide all fields");
//       }
//       // if (!storedUser) {
//       //   alert("User not found, please login again");
//       //   return;
//       // }
//       console.log("USER:", user);

//       const token = localStorage.getItem("token");

//       const { data } = await API.post(
//         "/api/v1/inventory/create-inventory",
//         {
//           email: storedUser?.email,
//           organisation: selectedOrgId,
//           inventoryType,
//           bloodGroup,
//           quantity: Number(quantity),
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`, // important
//           },
//         },
//       );
//       getBloodRecords();

//       console.log("RESPONSE:", data);

//       if (data?.success) {
//         alert("New Record Created");
//         await getBloodRecords();
//         // getBloodRecords();
//         setShowModal(false);
//         // window.location.reload();
//       } else {
//         alert(data?.message);
//       }
//     } catch (error) {
//       console.log("ERROR:", error.response?.data || error.message);
//       alert(error.response?.data?.message || "Something went wrong");
//       // window.location.reload();
//       // console.log(error);
//       // alert("Something Went Wrong");
//     }
//   };

//   return (
//     <>
//       <div className="modal-content custom-modal">
//         <div className="custom-modal-overlay">
//           <div className="custom-modal-box">
//             <div
//               style={{
//                 position: "fixed",
//                 top: 0,
//                 left: 0,
//                 width: "100%",
//                 height: "100%",
//                 background: "rgba(0,0,0,0.5)",
//               }}
//             >
//               <div
//                 style={{
//                   background: "white",
//                   padding: "20px",
//                   margin: "100px auto",
//                   width: "300px",
//                 }}
//               >
//                 <div
//                   className="modal fade"
//                   id="staticBackdrop"
//                   tabIndex={-1}
//                   aria-hidden="true"
//                 ></div>
//                 <div>
//                   <div className="modal-dialog">
//                     <div className="modal-content">
//                       <div className="modal-header mb-3">
//                         <h1
//                           className="modal-title fs-5"
//                           id="staticBackdropLabel"
//                         >
//                           Manage Blood Record
//                         </h1>
//                         <button onClick={() => setShowModal(false)}> ✖</button>
//                       </div>

//                       <div className="modal-body">
//                         <div className="d-flex mb-3">
//                           Blood Type : &nbsp;
//                           <div className="form-check form-check-inline mb-3">
//                             <input
//                               type="radio"
//                               name="inRadio"
//                               value={"in"}
//                               checked={inventoryType === "in"}
//                               onChange={(e) => setInventoryType(e.target.value)}
//                               className="form-check-input"
//                               placeholder="Blood Type"
//                             />
//                             <label htmlFor="in" className="form-check-label">
//                               IN
//                             </label>
//                           </div>
//                           <div className="form-check form-check-inline mb-3">
//                             <input
//                               type="radio"
//                               name="inRadio"
//                               value={"out"}
//                               checked={inventoryType === "out"}
//                               onChange={(e) => setInventoryType(e.target.value)}
//                               className="form-check-input"
//                               placeholder="Blood Type"
//                             />
//                             <label htmlFor="out" className="form-check-label">
//                               OUT
//                             </label>
//                           </div>
//                         </div>

//                         <h4>Add Inventory</h4>
//                         <select
//                           className="form-select"
//                           value={bloodGroup}
//                           aria-label="Default select example"
//                           onChange={(e) => setBloodGroup(e.target.value)}
//                         >
//                           <option defaultValue="Open this select menu">
//                             Open this select menu
//                           </option>
//                           <option value={"A+"}>A+</option>
//                           <option value={"A-"}>A-</option>
//                           <option value={"B+"}>B+</option>
//                           <option value={"B-"}>B-</option>
//                           <option value={"AB+"}>AB+</option>
//                           <option value={"AB-"}>AB-</option>
//                           <option value={"O+"}>O+</option>
//                           <option value={"O-"}>O-</option>
//                         </select>

//                         <InputType
//                           labelText={"Donor Email"}
//                           labelFor={"donorEmail"}
//                           inputType={"email"}
//                           value={email}
//                           onChange={(e) => setemail(e.target.value)}
//                         />

//                         <InputType
//                           labelText={"Quantity (ML)"}
//                           labelFor={"Quantity"}
//                           inputType={"Number"}
//                           value={quantity}
//                           onChange={(e) => setQuantity(e.target.value)}
//                         />
//                         {/* <button onClick={handleSubmit}>Submit</button> */}
//                         <div className="btn-group-gap">
//                           <button
//                             type="button"
//                             className="btn btn-primary"
//                             onClick={handleSubmit}
//                           >
//                             Submit
//                           </button>
//                           {/* <button onClick={() => setShowModal(false)}>Close</button> */}
//                           <button
//                             className="btn btn-primary"
//                             data-bs-dismiss="modal"
//                             onClick={() => setShowModal(false)}
//                           >
//                             Close
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Modal;

import React, { useState } from "react";
import { useSelector } from "react-redux";
import API from "../../../services/API";

const Modal = ({ setShowModal, getBloodRecords }) => {
  const { user } = useSelector((state) => state.auth);

  const [inventoryType, setInventoryType] = useState("in");
  const [bloodGroup, setBloodGroup] = useState("");
  const [quantity, setQuantity] = useState("");
  const [email, setEmail] = useState("");

  // ================= HANDLE SUBMIT =================
  const handleSubmit = async () => {
    try {
      if (!bloodGroup || !quantity || !email) {
        return alert("Please fill all fields");
      }

      const { data } = await API.post(
        "/api/v1/inventory/create-inventory",
        {
          inventoryType,
          bloodGroup,
          quantity: Number(quantity),
          email,
          organisation: user?._id,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      if (data?.success) {
        alert("Inventory Added Successfully");

        getBloodRecords();

        setShowModal(false);
      } else {
        alert(data?.message);
      }
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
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
        zIndex: 999,
      }}
    >
      {/* MODAL BOX */}
      <div
        style={{
          background: "white",
          width: "420px",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "25px",
          }}
        >
          <h2
            style={{
              color: "#b30000",
              margin: 0,
            }}
          >
            Add Blood Record
          </h2>

          <button
            onClick={() => setShowModal(false)}
            style={{
              border: "none",
              background: "transparent",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            ✖
          </button>
        </div>

        {/* INVENTORY TYPE */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: "20px",
          }}
        >
          <label>
            <input
              type="radio"
              value="in"
              checked={inventoryType === "in"}
              onChange={(e) => setInventoryType(e.target.value)}
            />{" "}
            Blood IN
          </label>

          <label>
            <input
              type="radio"
              value="out"
              checked={inventoryType === "out"}
              onChange={(e) => setInventoryType(e.target.value)}
            />{" "}
            Blood OUT
          </label>
        </div>

        {/* BLOOD GROUP */}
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

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        {/* QUANTITY */}
        <input
          type="number"
          placeholder="Enter Quantity (ML)"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={inputStyle}
        />

        {/* BUTTONS */}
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
              background: "#6c757d",
              color: "white",
              border: "none",
              padding: "12px 18px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            style={{
              background: "#b30000",
              color: "white",
              border: "none",
              padding: "12px 18px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

// ================= INPUT STYLE =================
const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "15px",
};

export default Modal;
