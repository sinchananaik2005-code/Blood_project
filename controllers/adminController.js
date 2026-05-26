const userModel = require("../models/userModel");

//GET DONOR LIST
const getDonorListController = async (req, res) => {
  try {
    // const donorData = await userModel
    //   .find({ role: "donor" })
    //   .sort({ createdAt: -1 });
    const donorData = await userModel
      .find({ role: "donor" })
      .select("name email phone bloodGroup quantity createdAt");

    return res.status(200).send({
      success: true,
      message: "Donor List Fetched Successfully",
      donorData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Donor List API",
      error,
    });
  }
};

//GET HOSPITAL LIST
const getHospitalListController = async (req, res) => {
  try {
    const hospitalData = await userModel
      .find({ role: "hospital" })
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: "Hospital List Fetched Successfully",
      hospitalData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Hospital List API",
      error,
    });
  }
};

//GET ORG LIST
const getOrgListController = async (req, res) => {
  try {
    const orgData = await userModel
      .find({ role: "organisation" })
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: "ORG List Fetched Successfully",
      orgData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in ORG List API",
      error,
    });
  }
};
//********************

//DELETE DONOR
const deleteDonorController = async (req, res) => {
  try {
    await userModel.findByIdAndDelete(req.params.id);

    return res.status(200).send({
      success: true,
      message: "Record Deleted Successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Deleting Record",
      error,
    });
  }
};

//EXPORT
module.exports = {
  getDonorListController,
  getHospitalListController,
  getOrgListController,
  deleteDonorController,
};
