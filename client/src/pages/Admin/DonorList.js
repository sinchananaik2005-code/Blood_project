import React, { useEffect, useState } from "react";
import Layout from "./../../components/shared/Layout/Layout";
import moment from "moment";
import API from "../../services/API";

const DonorList = () => {
  const [data, setData] = useState([]);
  //find donor records
  const getDonors = async () => {
    try {
      const res = await API.get("/api/v1/admin/donor-list");
      console.log("Donor response:", res.data);

      if (res.data?.success) {
        console.log(res.data.donorData);
        setData(res.data.donorData);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    console.log("TOKEN IN DONOR:", localStorage.getItem("token"));
    getDonors();
  }, []);

  //delete donor
  const handleDelete = async (id) => {
    try {
      let answer = window.confirm(
        "Are you sure you want to delete this donor?",
      );
      if (!answer) return;
      const { data } = await API.delete(`/api/v1/admin/delete-donor/${id}`);
      alert(data.message);
      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Error deleting donor");
    }
  };

  return (
    <Layout>
      <h1>Donor Page</h1>
      {/* <table className="table"> */}
      <table className="table table-bordered table-striped mt-3">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Phone</th>
            <th scope="col">Blood Group</th>
            <th scope="col">Quantity (ML)</th>
            <th scope="col">Date</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((record) => (
            <tr key={record?._id}>
              <td>
                {record?.name
                  ? record.name
                  : record?.organisationName
                    ? `${record.organisationName} (ORG)`
                    : "N/A"}
              </td>

              <td>{record?.email || "N/A"}</td>

              <td>{record?.phone || "N/A"}</td>

              {/* BLOOD GROUP */}
              <td>
                <span
                  style={{
                    background: "#ffe5e5",
                    color: "#d81b60",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontWeight: "600",
                  }}
                >
                  {record?.bloodGroup || "N/A"}
                </span>
              </td>

              {/* QUANTITY */}
              <td>
                <span
                  style={{
                    background: "#f3e5f5",
                    color: "#7b1fa2",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontWeight: "600",
                  }}
                >
                  {record?.quantity || 0} ML
                </span>
              </td>
              <td>
                {record?.createdAt
                  ? moment(record.createdAt).format("DD/MM/YYYY hh:mm A")
                  : "N/A"}
              </td>

              <td>
                <div
                  className="btn btn-danger"
                  onClick={() => handleDelete(record._id)}
                >
                  Delete
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
};

export default DonorList;
