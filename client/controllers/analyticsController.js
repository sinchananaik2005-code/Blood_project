// const inventoryModel = require("../models/inventoryModel");
// const mongoose = require("mongoose");
// //GET BLOOD DATA
// const bloodGroupDetailsController = async (req, res) => {
//   try {
//     const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
//     const bloodGroupData = [];

//     const organisation = new mongoose.Types.ObjectId(req.user.userId);
//     let matchFilter = {};

//     if (req.user.role === "organisation") {
//       matchFilter.organisation = new mongoose.Types.ObjectId(req.user.userId);
//     }

//     //GET SINGLE BLOOD GROUP
//     await Promise.all(
//       bloodGroups.map(async (bloodGroup) => {
//         //COUNT TOTAL IN
//         const totalIn = await inventoryModel.aggregate([
//           {
//             $match: {
//               bloodGroup: bloodGroup,
//               inventoryType: "in",
//               organisation,
//             },
//           },
//           {
//             $group: {
//               _id: null,
//               total: { $sum: "$quantity" },
//             },
//           },
//         ]);
//         //COUNT TOTAL OUT
//         const totalOut = await inventoryModel.aggregate([
//           {
//             $match: {
//               bloodGroup: bloodGroup,
//               inventoryType: "out",
//               organisation,
//             },
//           },
//           {
//             $group: {
//               _id: null,
//               total: { $sum: "$quantity" },
//             },
//           },
//         ]);
//         //CALCULATE TOTAL
//         const availableBlood =
//           (totalIn[0]?.total || 0) - (totalOut[0]?.total || 0);

//         //PUSH DATA
//         bloodGroupData.push({
//           bloodGroup,
//           totalIn: totalIn[0]?.total || 0,
//           totalOut: totalOut[0]?.total || 0,
//           availableBlood,
//         });
//       }),
//     );

//     return res.status(200).send({
//       success: true,
//       message: "Blood Group Data Fetch Successfully",
//       bloodGroupData,
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(500).send({
//       success: false,
//       message: "Error In Blood group Data Analytics API ",
//       error,
//     });
//   }
// };

// module.exports = { bloodGroupDetailsController };

const inventoryModel = require("../models/inventoryModel");
const mongoose = require("mongoose");

const bloodGroupDetailsController = async (req, res) => {
  try {
    const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

    const bloodGroupData = [];

    const organisation = new mongoose.Types.ObjectId(req.user.userId);

    for (const bloodGroup of bloodGroups) {
      // TOTAL IN
      const totalIn = await inventoryModel.aggregate([
        {
          $match: {
            organisation,
            inventoryType: "in",
            bloodGroup,
          },
        },
        {
          $group: {
            _id: "$bloodGroup",
            total: {
              $sum: "$quantity",
            },
          },
        },
      ]);

      // TOTAL OUT
      const totalOut = await inventoryModel.aggregate([
        {
          $match: {
            organisation,
            inventoryType: "out",
            bloodGroup,
          },
        },
        {
          $group: {
            _id: "$bloodGroup",
            total: {
              $sum: "$quantity",
            },
          },
        },
      ]);

      const availableBlood =
        (totalIn[0]?.total || 0) - (totalOut[0]?.total || 0);

      bloodGroupData.push({
        bloodGroup,
        totalIn: totalIn[0]?.total || 0,
        totalOut: totalOut[0]?.total || 0,
        availableBlood,
      });
    }

    return res.status(200).send({
      success: true,
      message: "Blood Group Data Fetch Successfully",
      bloodGroupData,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error In Blood group Data Analytics API",
      error,
    });
  }
};

module.exports = { bloodGroupDetailsController };
