const { request } = require("express");
const inventoryModel = require("../models/inventoryModel");
const userModel = require("../models/userModel");
const mongoose = require("mongoose");

// CREATE INVENTOR
//Y
//
// const createInventoryController = async (req, res) => {
//   try {
//     const userId = req.user.userId;

//     const {
//       bloodGroup,
//       quantity,
//       inventoryType,
//       donorEmail,
//       email,
//       organisation,
//     } = req.body;

//     if (!bloodGroup || !inventoryType || !quantity) {
//       return res.status(400).send({
//         success: false,
//         message: "Please provide all fields",
//       });
//     }

//     if (!userId) {
//       return res.status(401).send({
//         success: false,
//         message: "Unauthorized user",
//       });
//     }

//     let hospital = null;
//     let donor = null;

//     // ================= OUT BLOOD =================
//     if (inventoryType === "out") {
//       hospital = userId;

//       const requestedQuantity = Number(quantity);

//       const orgId = new mongoose.Types.ObjectId(organisation);

//       const totalIn = await inventoryModel.aggregate([
//         {
//           $match: {
//             organisation: orgId,
//             inventoryType: "in",
//             bloodGroup,
//           },
//         },
//         {
//           $group: {
//             _id: "$bloodGroup",
//             total: { $sum: "$quantity" },
//           },
//         },
//       ]);

//       const totalOut = await inventoryModel.aggregate([
//         {
//           $match: {
//             organisation: orgId,
//             inventoryType: "out",
//             bloodGroup,
//           },
//         },
//         {
//           $group: {
//             _id: "$bloodGroup",
//             total: { $sum: "$quantity" },
//           },
//         },
//       ]);

//       const inQty = totalIn[0]?.total || 0;
//       const outQty = totalOut[0]?.total || 0;

//       const available = inQty - outQty;

//       if (available < requestedQuantity) {
//         return res.status(400).send({
//           success: false,
//           message: `Only ${available} ML of ${bloodGroup} available`,
//         });
//       }
//     }

//     // ================= IN BLOOD =================
//     if (inventoryType === "in") {
//       donor = userId;
//     }

//     // ================= SAVE =================
//     const newInventory = new inventoryModel({
//       donorEmail,
//       email,
//       organisation: new mongoose.Types.ObjectId(organisation),
//       hospital,
//       donor,
//       inventoryType,
//       bloodGroup,
//       quantity: Number(quantity),
//       user: userId,
//     });

//     await newInventory.save();

//     return res.status(201).send({
//       success: true,
//       message: "Inventory created successfully",
//       newInventory,
//     });
//   } catch (error) {
//     console.log("INVENTORY ERROR:", error);
//     return res.status(500).send({
//       success: false,
//       message: "Error In Creating Inventory API",
//       error,
//     });
//   }
// };
const createInventoryController = async (req, res) => {
  try {
    const userId = req.user.userId;

    const {
      bloodGroup,
      quantity,
      inventoryType,
      donorEmail,
      email,
      organisation,
    } = req.body;

    if (!bloodGroup || !inventoryType || !quantity) {
      return res.status(400).send({
        success: false,
        message: "Please provide all fields",
      });
    }

    let hospital = null;
    let donor = null;

    // 🟢 BLOOD REQUEST (OUT → HOSPITAL)
    // if (inventoryType === "out") {
    //   hospital = userId;
    // }

    // 🟢 BLOOD DONATION (IN → DONOR)
    if (inventoryType === "in") {
      donor = userId;
    }

    if (inventoryType === "out") {
      hospital = req.body.hospital; // ❗ IMPORTANT FIX
    }

    const orgId = organisation
      ? new mongoose.Types.ObjectId(organisation)
      : null;

    const newInventory = new inventoryModel({
      bloodGroup,
      quantity: Number(quantity),
      inventoryType,
      donorEmail,
      email,
      organisation: new mongoose.Types.ObjectId(organisation),
      hospital,
      donor,
      user: userId,
    });

    await newInventory.save();

    return res.status(201).send({
      success: true,
      // message: "Inventory created successfully",
      // newInventory,
      message:
        inventoryType === "in"
          ? "Blood Donated Successfully"
          : "Blood Request Successful",
      newInventory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error creating inventory",
      error,
    });
  }
};
// const createInventoryController = async (req, res) => {
//   try {
//     const {
//       name,
//       age,
//       weight,
//       bloodGroup,
//       quantity,
//       inventoryType,
//       donorEmail,
//       email,
//       organisation,
//     } = req.body;
//     // const {
//     //   bloodGroup,
//     //   quantity,
//     //   inventoryType,
//     //   donorEmail,
//     //   email,
//     //   organisation,
//     // } = req.body;
//     if (!organisation) {
//       return res.status(400).send({
//         success: false,
//         message: "Organisation ID missing",
//       });
//     }
//     // Validation
//     if (!bloodGroup || !quantity || !inventoryType) {
//       return res.status(400).send({
//         success: false,
//         message: "All fields are required",
//       });
//     }

//     // Convert quantity
//     const qty = Number(quantity);

//     if (qty <= 0) {
//       return res.status(400).send({
//         success: false,
//         message: "Quantity must be greater than 0",
//       });
//     }

//     let donor = null;
//     let hospital = null;

//     // =========================
//     // BLOOD DONATION (IN)
//     // =========================
//     if (inventoryType === "in") {
//       donor = req.user.userId;
//     }

//     // =========================
//     // BLOOD REQUEST (OUT)
//     // =========================
//     if (inventoryType === "out") {
//       hospital = req.user.userId;

//       // Total Blood IN
//       const totalIn = await inventoryModel.aggregate([
//         {
//           $match: {
//             organisation: new mongoose.Types.ObjectId(organisation),
//             inventoryType: "in",
//             bloodGroup,
//           },
//         },
//         {
//           $group: {
//             _id: "$bloodGroup",
//             total: { $sum: "$quantity" },
//           },
//         },
//       ]);

//       // Total Blood OUT
//       const totalOut = await inventoryModel.aggregate([
//         {
//           $match: {
//             organisation: new mongoose.Types.ObjectId(organisation),
//             inventoryType: "out",
//             bloodGroup,
//           },
//         },
//         {
//           $group: {
//             _id: "$bloodGroup",
//             total: { $sum: "$quantity" },
//           },
//         },
//       ]);

//       const availableBlood =
//         (totalIn[0]?.total || 0) - (totalOut[0]?.total || 0);

//       // Check stock
//       if (availableBlood < qty) {
//         return res.status(400).send({
//           success: false,
//           message: `Only ${availableBlood} ML of ${bloodGroup} available`,
//         });
//       }
//     }

//     // Create Inventory
//     const inventory = new inventoryModel({
//       name,
//       age,
//       weight,
//       bloodGroup,
//       quantity: qty,
//       inventoryType,
//       donorEmail,
//       email,
//       organisation: new mongoose.Types.ObjectId(organisation),
//       donor,
//       hospital,
//       user: req.user.userId,
//     });
//     // const inventory = new inventoryModel({
//     //   bloodGroup,
//     //   quantity: qty,
//     //   inventoryType,
//     //   donorEmail,
//     //   email,
//     //   organisation,
//     //   donor,
//     //   hospital,
//     //   user: req.user.userId,
//     // });

//     await inventory.save();

//     return res.status(201).send({
//       success: true,
//       message:
//         inventoryType === "in"
//           ? "Blood Added Successfully"
//           : "Blood Request Successful",
//       inventory,
//     });
//   } catch (error) {
//     console.log("CREATE INVENTORY ERROR:", error);

//     return res.status(500).send({
//       success: false,
//       message: "Error In Create Inventory API",
//       error,
//     });
//   }
// };

//GET ALL BLOOD RECORDS
// const getInventoryController = async (req, res) => {
//   try {
//     const userId = req.user.userId; // FIXED

//     // const inventory = await inventoryModel.find({ user: req.userId });

//     const inventory = await inventoryModel
//       .find({ organisation: userId })
//       .populate("donor")
//       .populate("hospital")
//       .sort({ createdAt: -1 });

//     // console.log(donorId);
//     // const donor = await userModel.find({ _id: { $in: donorId } });

//     return res.status(200).send({
//       success: true,
//       message: "Donor record Fetched Successfully",
//       inventory,
//     });
//   } catch (error) {
//     console.log("GET INVENTORY ERROR:", error);
//     return res.status(500).send({
//       success: false,
//       message: "Error in Get Inventory",
//     });
//   }
// };
// const getInventoryController = async (req, res) => {
//   try {
//     const userId = req.user.userId;

//     const inventory = await inventoryModel
//       .find({ organisation: new mongoose.Types.ObjectId(organisation) })
//       .populate("donor", "name email phone")
//       .sort({ createdAt: -1 });

//     console.log(inventory);

//     return res.status(200).send({
//       success: true,
//       message: "Inventory fetched successfully",
//       inventory,
//     });
//   } catch (error) {
//     console.log("GET INVENTORY ERROR:", error);

//     return res.status(500).send({
//       success: false,
//       message: "Error in Get Inventory",
//       error,
//     });
//   }
// };
const getInventoryController = async (req, res) => {
  try {
    // const inventory = await inventoryModel
    //   .find({})
    //   .populate("donor", "name email phone")
    //   .sort({ createdAt: -1 });
    const inventory = await inventoryModel
      .find({})
      .populate("donor", "name email phone")
      .populate("hospital", "hospitalName email phone")
      .populate("organisation", "organisationName")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      inventory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error fetching inventory",
    });
  }
};

//GET HOSPITAL BLOOD RECORDS
// GET HOSPITAL ANALYTICS
// const getInventoryHospitalController = async (req, res) => {
//   try {
//     const inventory = await inventoryModel
//       .find({
//         inventoryType: "in", // ONLY DONOR BLOOD
//       })
//       .populate("donor", "name email bloodGroup quantity")
//       .populate("organisation", "organisationName")
//       .sort({ createdAt: -1 });

//     return res.status(200).send({
//       success: true,
//       inventory,
//     });
//   } catch (error) {
//     console.log("Hospital INVENTORY ERROR:", error);

//     return res.status(500).send({
//       success: false,
//       message: "Error in Hospital Analytics API",
//       error,
//     });
//   }
// };
const getInventoryHospitalController = async (req, res) => {
  try {
    // const inventory = await inventoryModel
    //   .find({})
    //   .populate("donor", "name email bloodGroup")
    //   .populate("organisation", "organisationName")
    //   .sort({ createdAt: -1 });

    const inventory = await inventoryModel
      .find({})
      .populate("donor", "name email bloodGroup")
      .populate("hospital", "hospitalName email")
      .populate("organisation", "organisationName")
      .sort({ createdAt: -1 });

    // const formatted = inventory.map((item) => ({
    //   id: item._id,
    //   bloodGroup: item.bloodGroup,
    //   quantity: item.quantity,
    //   type: item.inventoryType, // "in" or "out"
    //   donor: item.donor,
    //   organisation: item.organisation,
    //   createdAt: item.createdAt,
    // }));

    return res.status(200).send({
      success: true,
      inventory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in analytics",
    });
  }
};

//GET BLOOD RECORDS OF 3
const getRecentInventoryController = async (req, res) => {
  try {
    const inventory = await inventoryModel
      .find({
        organisation: req.user.userId,
      })
      .limit(3)
      .sort({ createdAt: -1 });
    return res.status(200).send({
      success: true,
      message: "Recent Inventory Data",
      inventory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In Recent Inventory API",
      error,
    });
  }
};

//Get donor records
const getDonorsController = async (req, res) => {
  try {
    const organisation = req.user.userId;
    //Find Donor
    const donorIds = await inventoryModel.distinct("donor", {
      organisation,
    });

    const donors = await userModel.find({
      _id: { $in: donorIds },
    });

    return res.status(200).send({
      success: true,
      donors,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Donor records",
      error,
    });
  }
};
const getHospitalController = async (req, res) => {
  try {
    const organisation = req.user.userId;

    const inventory = await inventoryModel
      .find({ organisation })
      .populate("hospital", "hospitalName email phone address");

    const hospitals = inventory
      .map((item) => item.hospital)
      .filter((item) => item !== null && item !== undefined);

    // remove duplicates
    const uniqueHospitals = [
      ...new Map(hospitals.map((h) => [h._id.toString(), h])).values(),
    ];

    return res.status(200).send({
      success: true,
      hospitals: uniqueHospitals,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error fetching hospitals",
    });
  }
};
// const getHospitalController = async (req, res) => {
//   try {
//     const organisation = req.user.userId;
//     const hospitalIds = await inventoryModel.distinct("hospital", {
//       organisation,
//     });

//     const hospitals = await userModel.find({
//       _id: { $in: hospitalIds },
//     });

//     // const inventory = await inventoryModel
//     //   .find({ organisation })
//     //   .populate("hospital", "hospitalName email phone address");

//     // extract hospitals only
//     // const hospitals = inventory
//     //   .filter((item) => item.hospital)
//     //   .map((item) => item.hospital);

//     return res.status(200).send({
//       success: true,
//       hospitals,
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(500).send({
//       success: false,
//       message: "Error fetching hospitals",
//     });
//   }
// };

// const getHospitalController = async (req, res) => {
//   try {
//     const organisation = req.user.userId;
//     //Get hospital
//     const hospitalId = await inventoryModel.distinct("hospital", {
//       organisation,
//     });
//     //FIND HOSPITAL
//     const hospitals = await userModel
//       .find({
//         _id: { $in: hospitalId },
//       })
//       .select("hospitalName email phone address");

//     return res.status(200).send({
//       success: true,
//       message: "Hospital data fetched successfully",
//       hospitals,
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(500).send({
//       success: false,
//       message: "Error in get hospital API",
//       error,
//     });
//   }
// };

// get ORg

const getOrganisationController = async (req, res) => {
  try {
    // GET ALL ORGANISATIONS
    const organisation = await userModel.find({
      role: "organisation",
    });

    return res.status(200).send({
      success: true,
      organisation,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error in Organisation API",
      error,
    });
  }
};
//get ORG for hospitals
const getOrgForHospitalController = async (req, res) => {
  try {
    const hospital = req.user.userId;
    const orgId = await inventoryModel.distinct("organisation", { hospital });
    //find org
    const organisation = await userModel.find({
      _id: { $in: orgId },
    });
    return res.status(200).send({
      success: true,
      message: "Hospital Org Data Fetched Successfully",
      organisation,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Hospital ORG API",
      error,
    });
  }
};

module.exports = {
  createInventoryController,
  getInventoryController,
  getDonorsController,
  getHospitalController,
  getOrganisationController,
  getOrgForHospitalController,
  getInventoryHospitalController,
  getRecentInventoryController,
};
