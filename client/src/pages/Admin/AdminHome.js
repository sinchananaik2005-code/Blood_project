import React from "react";
import Layout from "../../components/shared/Layout/Layout";
import { useSelector } from "react-redux";

const AdminHome = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <Layout>
      <div className="container">
        <div className="d-flex flex-column mt-4">
          <h1>
            Welcome Admin<i className="text-success">{user?.name}</i>
          </h1>
          <h1>Manage Blood Bank App</h1>
          <hr />
          <p>hello everyone</p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminHome;
