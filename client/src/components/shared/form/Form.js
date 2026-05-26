// import React, { useState } from "react";
// import InputType from "./InputType";
// import { Link } from "react-router-dom";
// // import API from "../../../services/API";
// // import { combineReducers } from "@reduxjs/toolkit";

// const Form = ({ formType, submitBtn, formTitle, handleSubmit }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("donor");
//   const [name, setName] = useState("");
//   const [organisationName, setOrganisationName] = useState("");
//   const [hospitalName, setHospitalName] = useState("");
//   const [website, setWebsite] = useState("");
//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");

//   return (
//     <form
//       // onSubmit={(e) =>
//       //   handleSubmit(e, {
//       //     email,
//       //     password,
//       //     role,
//       //     name: role === "donor" || role === "admin" ? name : "",
//       //     organisationName: role === "organisation" ? organisationName : "",
//       //     hospitalName: role === "hospital" ? hospitalName : "",
//       //     website,
//       //     address,
//       //     phone,
//       //   })
//       // }
//       onSubmit={(e) =>
//         handleSubmit(e, {
//           email,
//           password,
//           role,
//           website,
//           address,
//           phone,
//         })
//       }
//     >
//       <h1 className="text-center">{formTitle}</h1>
//       <hr />
//       <div className="d-flex mb-4">
//         <div className="form-check">
//           <input
//             type="radio"
//             className="form-check-input"
//             name="role"
//             id="donorRadio"
//             value="donor"
//             onChange={(e) => setRole(e.target.value)}
//             defaultChecked
//           />
//           <label htmlFor="donorRadio" className="form-check-label">
//             Donor
//           </label>
//         </div>

//         <div className="form-check ms-4">
//           <input
//             type="radio"
//             className="form-check-input"
//             name="role"
//             id="adminRadio"
//             value="admin"
//             onChange={(e) => setRole(e.target.value)}
//           />
//           <label htmlFor="adminRadio" className="form-check-label">
//             Admin
//           </label>
//         </div>

//         <div className="form-check ms-4">
//           <input
//             type="radio"
//             className="form-check-input"
//             name="role"
//             id="hospitalRadio"
//             value="hospital"
//             onChange={(e) => setRole(e.target.value)}
//           />
//           <label htmlFor="hospitalRadio" className="form-check-label">
//             Hospital
//           </label>
//         </div>

//         <div className="form-check ms-4">
//           <input
//             type="radio"
//             className="form-check-input"
//             name="role"
//             id="organisationRadio"
//             value="organisation"
//             onChange={(e) => setRole(e.target.value)}
//           />
//           <label htmlFor="organisationRadio" className="form-check-label">
//             Organisation
//           </label>
//         </div>
//       </div>

//       {/* Conditional Rendering */}
//       {formType === "login" && (
//         <>
//           <InputType
//             labelText="Email"
//             labelFor="email"
//             inputType="email"
//             name="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <InputType
//             labelText="Password"
//             labelFor="password"
//             inputType="password"
//             name="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </>
//       )}

//       {formType === "register" && (
//         <>
//           {(role === "admin" || role === "donor") && (
//             <InputType
//               labelText={"Name"}
//               labelFor={"forName"}
//               inputType={"text"}
//               name={"name"}
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//           )}

//           {role === "organisation" && (
//             <InputType
//               labelText={"Organisation Name"}
//               labelFor={"forOrganisationName"}
//               inputType={"text"}
//               name={"organisationName"}
//               value={organisationName}
//               onChange={(e) => setOrganisationName(e.target.value)}
//             />
//           )}

//           {role === "hospital" && (
//             <InputType
//               labelText={"Hospital Name"}
//               labelFor={"forHospitalName"}
//               inputType={"text"}
//               name={"hospitalName"}
//               value={hospitalName}
//               onChange={(e) => setHospitalName(e.target.value)}
//             />
//           )}

//           <InputType
//             labelText="Email"
//             inputType="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <InputType
//             labelText="Password"
//             inputType="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <InputType
//             labelText={"Website"}
//             labelFor={"forWebsite"}
//             inputType={"text"}
//             name={"website"}
//             value={website}
//             onChange={(e) => setWebsite(e.target.value)}
//           />

//           <InputType
//             labelText={"Address"}
//             labelFor={"forAddress"}
//             inputType={"text"}
//             name={"address"}
//             value={address}
//             onChange={(e) => setAddress(e.target.value)}
//           />

//           <InputType
//             labelText={"Phone"}
//             labelFor={"forPhone"}
//             inputType={"text"}
//             name={"phone"}
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//           />
//         </>
//       )}

//       <div className="d-flex flex-row justify-content-between">
//         {formType === "login" ? (
//           <p>
//             Not registered? Register
//             <Link to="/register"> Here !</Link>
//           </p>
//         ) : (
//           <p>
//             Already User?
//             <Link to="/login"> Login !</Link>
//           </p>
//         )}

//         <button className="btn btn-primary" type="submit">
//           {submitBtn}
//         </button>
//       </div>
//     </form>
//   );
// };

// export default Form;

import React, { useState } from "react";
import InputType from "./InputType";
import { Link } from "react-router-dom";

const Form = ({ formType, submitBtn, formTitle, handleSubmit }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("donor");
  const [name, setName] = useState("");
  const [organisationName, setorganisationName] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [website, setWebsite] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [weight, setWeight] = useState("");
  const [quantity, setQuantity] = useState("");

  //  CLEAN & ROLE-BASED PAYLOAD (IMPORTANT FIX)
  const submitHandler = (e) => {
    e.preventDefault();

    const payload = {
      email: email?.trim(),
      password: password?.trim(),
      role,
      website,
      address,
      phone: phone?.trim(), //  ADD THIS LINE
    };

    if (role === "donor" || role === "admin") {
      payload.name = name?.trim();
    }
    if (role === "donor") {
      payload.age = age;
      payload.bloodGroup = bloodGroup;
      payload.weight = weight;
      payload.quantity = quantity;
    }

    if (role === "organisation") {
      payload.organisationName = organisationName?.trim();
    }

    if (role === "hospital") {
      payload.hospitalName = hospitalName?.trim();
    }

    console.log("SENDING PAYLOAD:", payload);
    handleSubmit(e, payload);
  };

  return (
    <form onSubmit={submitHandler}>
      <h1 className="text-center">{formTitle}</h1>
      <hr />

      {/* ROLE SELECTION */}
      <div className="d-flex mb-4">
        <div className="form-check">
          <input
            type="radio"
            className="form-check-input"
            name="role"
            value="donor"
            defaultChecked
            onChange={(e) => setRole(e.target.value)}
          />
          <label className="form-check-label">Donor</label>
        </div>

        <div className="form-check ms-4">
          <input
            type="radio"
            className="form-check-input"
            name="role"
            value="admin"
            onChange={(e) => setRole(e.target.value)}
          />
          <label className="form-check-label">Admin</label>
        </div>

        <div className="form-check ms-4">
          <input
            type="radio"
            className="form-check-input"
            name="role"
            value="hospital"
            onChange={(e) => setRole(e.target.value)}
          />
          <label className="form-check-label">Hospital</label>
        </div>

        <div className="form-check ms-4">
          <input
            type="radio"
            className="form-check-input"
            name="role"
            value="organisation"
            onChange={(e) => setRole(e.target.value)}
          />
          <label className="form-check-label">Organisation</label>
        </div>
      </div>

      {/* LOGIN */}
      {formType === "login" && (
        <>
          <InputType
            labelText="Email"
            inputType="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputType
            labelText="Password"
            inputType="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </>
      )}

      {/* REGISTER */}
      {formType === "register" && (
        <>
          {(role === "donor" || role === "admin") && (
            <InputType
              labelText="Name"
              inputType="text"
              value={name}
              placeholder="Enter Name"
              onChange={(e) => setName(e.target.value)}
            />
          )}

          {role === "organisation" && (
            <InputType
              labelText="Organisation Name"
              inputType="text"
              placeholder="Enter Organisation Name"
              value={organisationName}
              onChange={(e) => setorganisationName(e.target.value)}
            />
          )}

          {role === "hospital" && (
            <InputType
              labelText="Hospital Name"
              inputType="text"
              placeholder="Enter Hospital Name"
              value={hospitalName}
              onChange={(e) => setHospitalName(e.target.value)}
            />
          )}

          <InputType
            labelText="Email"
            inputType="email"
            value={email}
            placeholder="Enter Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputType
            labelText="Password"
            inputType="password"
            value={password}
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <InputType
            labelText="Address"
            inputType="text"
            value={address}
            placeholder="Enter Address"
            onChange={(e) => setAddress(e.target.value)}
          />

          <InputType
            labelText="Phone"
            inputType="text"
            value={phone}
            placeholder="Enter Phone Number"
            onChange={(e) => setPhone(e.target.value)}
          />
          {/* DONOR ONLY FIELDS */}
          {role === "donor" && (
            <>
              {/* AGE */}
              <div className="mb-3">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter Age"
                  onChange={(e) => setAge(e.target.value)}
                />

                {age && (
                  <small
                    className={
                      age < 18 || age > 75 ? "text-danger" : "text-success"
                    }
                  >
                    {age < 18 || age > 75
                      ? "Not Eligible for Donation"
                      : "Eligible for Donation"}
                  </small>
                )}
              </div>

              {/* BLOOD GROUP */}
              <div className="mb-3">
                <label className="form-label">Blood Group</label>
                <select
                  className="form-control"
                  onChange={(e) => setBloodGroup(e.target.value)}
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>

              {/* WEIGHT */}
              <div className="mb-3">
                <label className="form-label">Weight (kg)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter Weight"
                  onChange={(e) => setWeight(e.target.value)}
                />{" "}
                {weight && (
                  <small
                    className={weight < 45 ? "text-danger" : "text-success"}
                  >
                    {weight < 45
                      ? "Minimum weight should be 45kg"
                      : "Eligible Weight"}
                  </small>
                )}
              </div>

              {/* QUANTITY */}
              <div className="mb-3">
                <label className="form-label">
                  Blood Quantity (100ml - 350ml)
                </label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter Quantity"
                  onChange={(e) => setQuantity(e.target.value)}
                />

                {quantity && (
                  <small
                    className={
                      quantity < 100 ||
                      quantity > 350 ||
                      (quantity === 350 && weight < 45)
                        ? "text-danger"
                        : "text-success"
                    }
                  >
                    {quantity < 100 || quantity > 350
                      ? "Quantity should be between 100ml and 350ml"
                      : quantity === 350 && weight < 45
                        ? "Weight must be above 45kg for 350ml donation"
                        : "Valid Donation Quantity"}
                  </small>
                )}
              </div>
            </>
          )}
        </>
      )}

      {/* FOOTER */}
      <div className="d-flex justify-content-between">
        {formType === "login" ? (
          <p>
            Not registered? <Link to="/register">Register</Link>
          </p>
        ) : (
          <p>
            Already user? <Link to="/login">Login</Link>
          </p>
        )}

        <button className="btn btn-primary" type="submit">
          {submitBtn}
        </button>
      </div>
    </form>
  );
};

export default Form;
