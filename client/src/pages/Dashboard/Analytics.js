import React, { useState, useEffect } from "react";
import Header from "../../components/shared/Layout/Header";
import API from "./../../services/API";
import moment from "moment";
import { useNavigate } from "react-router-dom";

const Analytics = () => {
  const [data, setData] = useState([]);
  const [inventoryData, setInventoryData] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const colors = [
    "#A47251",
    "#DD9E59",
    "#DCF0C3",
    "#FF9A86",
    "#FFD6A6",
    "#73A5CA",
    "#99AD7A",
    "#CA5995",
  ];
  //GET BLOoD GROUP DATA
  const getBloodGroupData = async () => {
    try {
      const { data } = await API.get("/api/v1/analytics/bloodGroups-data");
      if (data?.success) {
        setData(data?.bloodGroupData);
        console.log(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  //  LIFE CYCLE METHOD
  useEffect(() => {
    getBloodGroupData();
  }, []);

  //GET FUNCTION
  const getBloodRecords = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("❌ No token found");
        return;
      }

      const res = await API.get("/api/v1/inventory/get-recent-inventory");

      console.log("DATA:", res.data);

      if (res.data.success) {
        setInventoryData(res.data?.inventory); //  important
      }
    } catch (error) {
      console.log("ERROR:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getBloodRecords();
  }, []);

  return (
    <>
      <Header />
      {/* BACK BUTTON */}
      <div className="container mt-3">
        <button
          className="btn btn-dark"
          onClick={() =>
            navigate(user?.role === "admin" ? "/dashboard" : "/donor")
          }
        >
          ← Back
        </button>
      </div>
      <div className="d-flex flex-row flex-wrap mt-3">
        {data?.map((record, i) => (
          <div
            className="card m-2 p-1"
            key={i}
            style={{ width: "18rem", backgroundColor: `${colors[i]}` }}
          >
            <div className="card-body">
              <h1 className="card-title bg-light text-dark text-center mb-3">
                {record.bloodGroup}
              </h1>
              <p className="card-text">
                Total In : <b>{record.totalIn}</b>(ML)
              </p>
              <p className="card-text">
                Total Out : <b>{record.totalOut}</b>(ML)
              </p>
            </div>
            <div className="card-footer text-light bg-dark text-center">
              Total Available : <b>{record.availableBlood}</b>(ML)
            </div>
          </div>
        ))}
      </div>
      <div className="container my-3">
        <h1 className="my-3">Recent Blood Transactions</h1>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Blood Group</th>
              <th scope="col">Inventory Type</th>
              <th scope="col">Quantity</th>
              <th scope="col">Donor Email</th>
              <th scope="col">Time & Date</th>
            </tr>
          </thead>
          <tbody>
            {inventoryData?.map((record) => (
              <tr key={record._id}>
                <td>{record.bloodGroup}</td>
                <td>{record.inventoryType}</td>
                <td>{record.quantity}ML</td>
                <td>{record.email}</td>
                <td>{moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Analytics;
