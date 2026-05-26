const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  createInventoryController,
  getInventoryController,
  getDonorsController,
  getHospitalController,
  getOrganisationController,
  getOrgForHospitalController,
  getInventoryHospitalController,
  getRecentInventoryController,
} = require("../controllers/inventoryController");

const router = express.Router();
//Routes
//Add inventory || post
router.post("/create-inventory", authMiddleware, createInventoryController);

//GET ALL BLOOD RECORDS
router.get("/get-inventory", authMiddleware, getInventoryController);

//GET RECENT BLOOD RECORDS
router.get(
  "/get-recent-inventory",
  authMiddleware,
  getRecentInventoryController,
);

//GET HOSPITAL BLOOD RECORDS
router.get(
  "/get-inventory-hospital",
  authMiddleware,
  getInventoryHospitalController,
);

//GET ALL Donor RECORDs
router.get("/get-donors", authMiddleware, getDonorsController);

//GET ALL HOSPITAL RECORDS
router.get("/get-hospitals", authMiddleware, getHospitalController);

//GET ALL ORGANISATION RECORDS
router.get("/get-organisation", authMiddleware, getOrganisationController);

//GET ALL ORGANISATION  Hospital RECORD
router.get(
  "/get-organisation-for-hospital",
  authMiddleware,
  getOrgForHospitalController,
);

module.exports = router;
