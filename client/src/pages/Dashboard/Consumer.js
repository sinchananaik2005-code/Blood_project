import React, { useEffect, useState } from "react";
import Layout from "../../components/shared/Layout/Layout";
import moment from "moment";
import API from "../../services/API";
import { useSelector } from "react-redux";

const Consumer = () => {
  const { user } = useSelector((state) => state.auth);
  const [data, setData] = useState([]);
  //find donor records
  const getDonors = async () => {
    try {
      const res = await API.get("/api/v1/inventory/get-inventory-hospital");
      if (res.data?.success) {
        const consumers = res.data.inventory.filter(
          (item) => item.inventoryType === "out",
        );

        setData(consumers);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDonors(); // ✅ FIXED
  }, []);
  //  {
  //     filters: {
  //       inventoryType: "out",
  //       hospital: user?._id,
  //     },
  //   });
  //       console.log("Donor response:", res.data);

  //       if (res.data?.success) {
  //         setData(res.data.inventory);
  //       }
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   useEffect(() => {
  //     console.log("TOKEN IN DONOR:", localStorage.getItem("token"));
  //     getDonors();
  //   }, []);

  return (
    <Layout>
      <div className="container mt-4">
        {/* <table className="table"> */}
        <table className="table table-bordered table-striped mt-3">
          <thead>
            <tr>
              <th scope="col">Blood Group</th>
              <th scope="col">Inventory Type</th>
              <th scope="col">Quantity</th>
              <th scope="col">Email</th>
              <th scope="col">Date</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((record) => (
              <tr key={record?._id}>
                {/* <td>
                {record?.name
                  ? record.name
                  : record?.organisationName
                    ? `${record.organisationName} (ORG)`
                    : "N/A"}
              </td> */}
                <td>{record?.bloodGroup}</td>
                <td>{record?.inventoryType}</td>
                <td>{record?.quantity}</td>
                <td>{record?.email}</td>

                <td>
                  {record?.createdAt
                    ? moment(record.createdAt).format("DD/MM/YYYY hh:mm A")
                    : "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
          {/* <tbody>
            {data?.map((record) => (
              <tr key={record._id}>
                <td>{record.name || record.organisationName + " (ORG)"}</td>
                <td>{record.email}</td>
                <td>{record.phone}</td>
                <td>{moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}</td>
              </tr>
            ))}
          </tbody> */}
        </table>
      </div>
    </Layout>
  );
};

export default Consumer;
