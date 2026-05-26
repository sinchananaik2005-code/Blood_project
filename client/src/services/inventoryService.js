// import axios from "axios";

// export const createInventory = async (data) => {
//   const token = localStorage.getItem("token");

//   return axios.post("/api/v1/inventory/create-inventory", data, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });
// };

import axios from "axios";

export const createInventory = async (data) => {
  const token = localStorage.getItem("token");

  console.log("TOKEN:", token);
  console.log("DATA:", data);

  return axios.post(
    "http://localhost:8080/api/v1/inventory/create-inventory",
    data,
    {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
    },
  );
};
