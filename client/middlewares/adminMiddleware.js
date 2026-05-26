// const userModel = require("../models/userModel");

// module.exports = async (req, res, next) => {
//   try {
//     const user = await userModel.findById(req.user.userId);
//     //CHECK ADMIN
//     if (user?.role !== "admin") {
//       return res.status(401).send({
//         success: false,
//         // TotalCount: donorData.length,
//         message: "Auth Failed",
//       });
//     } else {
//       next();
//     }
//   } catch (error) {
//     console.log(error);
//     return res.status(500).send({
//       success: false,
//       message: "Auth Failed. Admin API",
//       error,
//     });
//   }
// };

const userModel = require("../models/userModel");

module.exports = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "User not found in request",
      });
    }

    const user = await userModel.findById(req.user.userId);

    if (user.role !== "admin") {
      return res.status(401).send({
        success: false,
        message: "Auth Failed (Not Admin)",
      });
    }

    next();
  } catch (error) {
    console.log(error);
    return res.status(401).send({
      success: false,
      message: "Auth Error",
    });
  }
};
