import React, { useEffect, useState } from "react";
import Layout from "../../components/shared/Layout/Layout";
import moment from "moment";
import API from "../../services/API";

const OrgList = () => {
  const [data, setData] = useState([]);
  //find donor records
  const getOrgs = async () => {
    try {
      const res = await API.get("/api/v1/admin/org-list");
      console.log("ORG response:", res.data);

      if (res.data?.success) {
        setData(res.data.orgData);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    console.log("TOKEN IN ORG:", localStorage.getItem("token"));
    getOrgs();
  }, []);

  //delete org
  const handleDelete = async (id) => {
    try {
      let answer = window.confirm(
        "Are you sure you want to delete this organisation?",
      );
      if (!answer) return;
      const { data } = await API.delete(`/api/v1/admin/delete-donor/${id}`);
      alert(data.message);
      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Error deleting organisation");
    }
  };

  return (
    <Layout>
      <h1>Org Page</h1>
      {/* <table className="table"> */}
      <table className="table table-bordered table-striped mt-3">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Phone</th>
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

              <td>{record?.user?.phone || "N/A"}</td>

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

export default OrgList;
